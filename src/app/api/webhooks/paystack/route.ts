import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/auth/server';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  try {
    const signature = request.headers.get('x-paystack-signature');
    const body = await request.text();
    
    // Verify webhook signature
    const secret = process.env.PAYSTACK_WEBHOOK_SECRET!;
    const hash = crypto
      .createHmac('sha512', secret)
      .update(body)
      .digest('hex');
    
    if (hash !== signature) {
      console.error('Invalid Paystack webhook signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }
    
    const event = JSON.parse(body);
    
    // Handle different event types
    switch (event.event) {
      case 'charge.success':
        await handleSuccessfulPayment(event.data);
        break;
      case 'charge.failed':
        await handleFailedPayment(event.data);
        break;
      case 'transfer.success':
        await handleTransferSuccess(event.data);
        break;
      case 'transfer.failed':
        await handleTransferFailed(event.data);
        break;
      default:
        console.log(`Unhandled Paystack event: ${event.event}`);
    }
    
    // Log webhook
    await logWebhook(event);
    
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Paystack webhook error:', error);
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 });
  }
}

async function handleSuccessfulPayment(data: any) {
  const supabase = await createServerClient();
  
  const { reference, amount, currency, customer, metadata, paid_at } = data;
  
  // Find order by reference
  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', metadata.order_id)
    .single();
  
  if (!order) {
    console.error('Order not found for reference:', reference);
    return;
  }
  
  // Update order status
  await supabase
    .from('orders')
    .update({
      status: 'completed',
      completed_at: paid_at,
    })
    .eq('id', order.id);
  
  // Create payment record
  await supabase.from('payments').insert({
    order_id: order.id,
    author_id: order.author_id,
    amount: amount / 100, // Convert from kobo
    currency,
    provider: 'paystack',
    provider_reference: reference,
    status: 'successful',
    paid_at: paid_at,
    metadata: data,
  });
  
  // Generate invoice
  await generateInvoice(order.id, supabase);
  
  // Create notification
  await supabase.from('notifications').insert({
    user_id: (await supabase.from('authors').select('user_id').eq('id', order.author_id).single()).data?.user_id,
    type: 'payment_received',
    title: 'Payment Received',
    message: `Payment of ${formatCurrency(amount / 100, currency)} received for your ${order.package_id} package.`,
    data: { order_id: order.id, payment_reference: reference },
    action_url: `/author/payments/${order.id}`,
    action_label: 'View Details',
  });
  
  // Notify admins
  await notifyAdmins('New Payment Received', `Order ${order.id} paid ${formatCurrency(amount / 100, currency)}`);
}

async function handleFailedPayment(data: any) {
  const supabase = await createServerClient();
  
  const { reference, metadata } = data;
  
  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', metadata.order_id)
    .single();
  
  if (!order) return;
  
  // Update order status
  await supabase
    .from('orders')
    .update({ status: 'failed' })
    .eq('id', order.id);
  
  // Create payment record
  await supabase.from('payments').insert({
    order_id: order.id,
    author_id: order.author_id,
    amount: 0,
    currency: 'NGN',
    provider: 'paystack',
    provider_reference: reference,
    status: 'failed',
    metadata: data,
  });
  
  // Create notification
  await supabase.from('notifications').insert({
    user_id: (await supabase.from('authors').select('user_id').eq('id', order.author_id).single()).data?.user_id,
    type: 'payment_failed',
    title: 'Payment Failed',
    message: `Your payment for order ${order.id} was not successful. Please try again.`,
    data: { order_id: order.id, payment_reference: reference },
    action_url: `/author/payments/${order.id}`,
    action_label: 'Retry Payment',
    priority: 'high',
  });
}

async function handleTransferSuccess(data: any) {
  // Handle royalty payouts
  console.log('Transfer successful:', data.reference);
}

async function handleTransferFailed(data: any) {
  console.error('Transfer failed:', data);
  // Alert finance team
}

async function generateInvoice(orderId: string, supabase: any) {
  const { data: order } = await supabase
    .from('orders')
    .select(`
      *,
      author:authors!inner(user_id, full_name, email),
      package:packages!inner(name, price, currency)
    `)
    .eq('id', orderId)
    .single();
  
  if (!order) return;
  
  const invoiceNumber = `INV-${new Date().getFullYear()}-${String(order.id).slice(0, 8).toUpperCase()}`;
  
  await supabase.from('invoices').insert({
    order_id: orderId,
    invoice_number: invoiceNumber,
    author_id: order.author_id,
    amount: order.subtotal,
    tax_amount: order.tax_amount,
    total_amount: order.total_amount,
    currency: order.currency,
    status: 'paid',
    due_date: new Date().toISOString().split('T')[0],
    issued_at: new Date().toISOString(),
    items: [{
      description: order.package.name,
      quantity: 1,
      unit_price: order.package.price,
      total: order.package.price,
    }],
  });
}

async function logWebhook(event: any) {
  const supabase = await createServerClient();
  await supabase.from('payment_webhooks').insert({
    provider: 'paystack',
    event_type: event.event,
    payload: event,
    processed: true,
    processed_at: new Date().toISOString(),
  });
}

async function notifyAdmins(title: string, message: string) {
  const supabase = await createServerClient();
  
  const { data: admins } = await supabase
    .from('user_roles')
    .select('user_id')
    .in('role_id', (await supabase.from('roles').select('id').in('name', ['admin', 'super_admin']).then(r => r.data.map(d => d.id))));
  
  if (admins) {
    const notifications = admins.map(admin => ({
      user_id: admin.user_id,
      type: 'system_announcement' as const,
      title,
      message,
      priority: 'normal' as const,
    }));
    
    await supabase.from('notifications').insert(notifications);
  }
}

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, ArrowRight, BookOpen, Shield, Users, TrendingUp, Rocket, Palette, FileText, CreditCard, MessageSquare, Bell, Settings, HelpCircle } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: FileText,
    title: 'Manuscript Management',
    description: 'Submit, track, and manage your manuscripts with version control and real-time status updates.',
  },
  {
    icon: BookOpen,
    title: 'Publishing Progress',
    description: 'Follow your book through every stage: editing, cover design, typesetting, proofreading, and printing.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Pay for publishing packages securely via Paystack (NGN) or Stripe (USD) with instant confirmation.',
  },
  {
    icon: MessageSquare,
    title: 'Direct Communication',
    description: 'Chat directly with your publishing team - editors, designers, and marketing specialists.',
  },
  {
    icon: Rocket,
    title: 'LaunchPad Marketing',
    description: 'Access marketing tools: social media kits, press kits, campaign calendars, and analytics.',
  },
  {
    icon: Shield,
    title: 'Documents & Contracts',
    description: 'Sign contracts digitally, access invoices, royalty reports, and all your documents in one place.',
  },
];

const packages = [
  {
    name: 'Essential',
    price: '₦150,000',
    period: 'one-time',
    description: 'Perfect for first-time authors',
    features: [
      'Manuscript assessment',
      'Basic editing (2 rounds)',
      'Cover design (2 concepts)',
      'ISBN assignment',
      'Print-ready files',
      'Basic distribution',
      '3 months marketing support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional',
    price: '₦350,000',
    period: 'one-time',
    description: 'Complete publishing package',
    features: [
      'Everything in Essential',
      'Comprehensive editing (4 rounds)',
      'Premium cover design (5 concepts)',
      'Professional typesetting',
      'Ebook conversion (ePub/PDF)',
      'Amazon KDP + Global distribution',
      '6 months marketing support',
      'Author website (1 year)',
      'Press kit creation',
    ],
    cta: 'Choose Professional',
    popular: true,
  },
  {
    name: 'Premium',
    price: '₦750,000',
    period: 'one-time',
    description: 'Full-service with marketing',
    features: [
      'Everything in Professional',
      'Developmental editing',
      'Custom illustrations/graphics',
      'Audiobook production',
      'Advanced marketing campaign',
      'Media outreach & PR',
      'Book launch event planning',
      '12 months marketing support',
      'Royalty management dashboard',
      'Priority support',
    ],
    cta: 'Choose Premium',
    popular: false,
  },
];

const stats = [
  { value: '500+', label: 'Books Published' },
  { value: '2,000+', label: 'Happy Authors' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '30+', label: 'Countries Reached' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header variant="public" />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Now accepting manuscripts for 2026 publishing season
              </div>
              
              <h1 className="heading-1 text-balance mb-6">
                Publish Your Book with <span className="text-primary">Confidence</span>
              </h1>
              
              <p className="body-lg text-muted-foreground max-w-2xl mx-auto mb-10">
                Nigeria's leading self-service publishing platform. Submit manuscripts, track progress, 
                manage payments, and launch your book with professional marketing tools.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Link href="/auth/register">
                  <Button size="lg" className="w-full sm:w-auto gap-2">
                    Start Publishing Free
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    View Packages
                  </Button>
                </Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="heading-2 mb-4">Everything You Need to Publish</h2>
              <p className="body-lg text-muted-foreground">
                From manuscript to marketplace, our platform handles every step of your publishing journey.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} className="card-hover">
                  <CardHeader>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="heading-2 mb-4">Simple, Transparent Pricing</h2>
              <p className="body-lg text-muted-foreground">
                Choose the package that fits your needs. No hidden fees, no surprises.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {packages.map((pkg) => (
                <Card key={pkg.name} className={cn('relative flex flex-col', pkg.popular && 'border-primary shadow-[0_0_0_1px]_hsl(var(--primary))')}>
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle>{pkg.name}</CardTitle>
                    <CardDescription>{pkg.description}</CardDescription>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{pkg.price}</span>
                      <span className="text-muted-foreground">/{pkg.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3 mb-6">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/auth/register">
                      <Button className={cn('w-full', pkg.popular ? 'bg-primary' : 'bg-secondary')} size="lg">
                        {pkg.cta}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="py-20 lg:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="heading-2 mb-4">How It Works</h2>
              <p className="body-lg text-muted-foreground">
                Three simple steps to get your book published professionally.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: '01',
                  title: 'Submit Manuscript',
                  description: 'Create an account, upload your manuscript, and choose your publishing package. Our team reviews within 48 hours.',
                  icon: FileText,
                },
                {
                  step: '02',
                  title: 'Publishing Process',
                  description: 'Track real-time progress through editing, cover design, typesetting, and proofreading. Communicate directly with your team.',
                  icon: Settings,
                },
                {
                  step: '03',
                  title: 'Launch & Market',
                  description: 'Your book goes live globally. Access LaunchPad for marketing tools, social media kits, and sales analytics.',
                  icon: Rocket,
                },
              ].map((item) => (
                <div key={item.step} className="relative">
                  <div className="absolute left-6 top-0 -translate-x-1/2">
                    <span className="text-4xl font-bold text-primary/20">{item.step}</span>
                  </div>
                  <div className="pl-16">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="heading-5 mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <Card className="bg-primary text-primary-foreground max-w-4xl mx-auto">
              <CardContent className="p-8 lg:p-12 text-center">
                <h2 className="heading-2 mb-4">Ready to Publish Your Book?</h2>
                <p className="body-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                  Join thousands of authors who have published with Malicha. Start your journey today.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/auth/register">
                    <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2">
                      Create Free Account
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-foreground/20 hover:bg-primary-foreground/10">
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl text-foreground mb-4">
                <span className="text-primary">M</span>alicha
              </Link>
              <p className="text-muted-foreground max-w-xs mb-6">
                Nigeria's leading self-service publishing platform. Empowering authors to publish professionally.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="LinkedIn">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Instagram">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/features" className="hover:text-foreground">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
                <li><Link href="/launchpad" className="hover:text-foreground">LaunchPad</Link></li>
                <li><Link href="/api-docs" className="hover:text-foreground">API Docs</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
                <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
                <li><Link href="/careers" className="hover:text-foreground">Careers</Link></li>
                <li><Link href="/press" className="hover:text-foreground">Press</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/help" className="hover:text-foreground">Help Center</Link></li>
                <li><Link href="/contact" className="hover:text-foreground">Contact Us</Link></li>
                <li><Link href="/faq" className="hover:text-foreground">FAQ</Link></li>
                <li><Link href="/status" className="hover:text-foreground">Status</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Malicha Publishing. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
              <Link href="/cookies" className="hover:text-foreground">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
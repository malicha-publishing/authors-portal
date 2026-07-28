import { z } from 'zod';

export const emailSchema = z.string().email('Invalid email address').toLowerCase().trim();

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password is too long')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

export const nameSchema = z
  .string()
  .min(2, 'Name must be at least 2 characters')
  .max(100, 'Name is too long')
  .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes')
  .trim();

export const phoneSchema = z
  .string()
  .regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format')
  .optional()
  .nullable();

export const urlSchema = z.string().url('Invalid URL').optional().nullable();

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  sort: z.string().optional(),
  order: z.enum(['asc', 'desc']).default('desc'),
});

export const idSchema = z.string().uuid('Invalid ID format');

export const dateRangeSchema = z.object({
  from: z.coerce.date().optional(),
  to: z.coerce.date().optional(),
});

export const fileUploadSchema = z.object({
  file: z.instanceof(File),
  maxSize: z.number().default(10 * 1024 * 1024), // 10MB
  allowedTypes: z.array(z.string()).default([
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg',
    'image/png',
    'image/webp',
  ]),
});

export const addressSchema = z.object({
  street: z.string().max(255).optional(),
  city: z.string().max(100).optional(),
  state: z.string().max(100).optional(),
  country: z.string().max(100).optional(),
  postalCode: z.string().max(20).optional(),
});

export const socialLinksSchema = z.object({
  twitter: urlSchema,
  linkedin: urlSchema,
  facebook: urlSchema,
  instagram: urlSchema,
  website: urlSchema,
});

export const metadataSchema = z.record(z.unknown()).optional().nullable();

// Auth Schemas
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
  fullName: nameSchema,
  terms: z.literal(true, { errorMap: () => ({ message: 'You must accept the terms' }) }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  password: passwordSchema,
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export const updateProfileSchema = z.object({
  fullName: nameSchema.optional(),
  phone: phoneSchema,
  bio: z.string().max(500, 'Bio must be 500 characters or less').optional(),
  avatarUrl: urlSchema,
  socialLinks: socialLinksSchema.optional(),
});

// Manuscript Schemas
export const manuscriptSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(200, 'Title is too long').trim(),
  subtitle: z.string().max(200, 'Subtitle is too long').optional().nullable(),
  genre: z.string().min(1, 'Genre is required').max(100),
  subGenre: z.string().max(100).optional().nullable(),
  wordCount: z.coerce.number().int().positive('Word count must be positive').max(500000, 'Word count too high'),
  pageCount: z.coerce.number().int().positive().optional().nullable(),
  language: z.string().length(2, 'Language must be a 2-letter code').default('en'),
  description: z.string().max(5000, 'Description too long').optional().nullable(),
  keywords: z.array(z.string().max(50)).max(10, 'Maximum 10 keywords').default([]),
  targetAudience: z.string().max(500).optional().nullable(),
  isbn: z.string().regex(/^(?:\d{10}|\d{13})$/, 'Invalid ISBN format').optional().nullable(),
});

export const manuscriptUpdateSchema = manuscriptSchema.partial();

export const manuscriptVersionSchema = z.object({
  manuscriptId: idSchema,
  version: z.coerce.number().int().positive(),
  fileUrl: z.string().url('Invalid file URL'),
  fileSize: z.number().positive(),
  fileType: z.string(),
  changelog: z.string().max(2000).optional().nullable(),
});

// Project Schemas
export const projectSchema = z.object({
  manuscriptId: idSchema,
  packageId: idSchema,
  title: z.string().min(3).max(200).trim(),
  description: z.string().max(5000).optional().nullable(),
  targetPublishDate: z.coerce.date().optional().nullable(),
});

export const projectStageSchema = z.object({
  projectId: idSchema,
  stageId: idSchema,
  status: z.enum(['pending', 'in_progress', 'review', 'approved', 'rejected', 'completed']).default('pending'),
  assignedTo: idSchema.optional().nullable(),
  dueDate: z.coerce.date().optional().nullable(),
  notes: z.string().max(2000).optional().nullable(),
});

// Package Schemas
export const packageSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters').max(100).trim(),
  slug: z.string().min(3).max(100).regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  description: z.string().max(5000).optional().nullable(),
  shortDescription: z.string().max(300).optional().nullable(),
  price: z.coerce.number().positive('Price must be positive').max(10000000, 'Price too high'),
  currency: z.string().length(3).default('NGN'),
  billingCycle: z.enum(['one_time', 'monthly', 'yearly']).default('one_time'),
  features: z.array(z.string()).default([]),
  deliverables: z.array(z.string()).default([]),
  maxRevisions: z.coerce.number().int().nonnegative().default(3),
  timelineDays: z.coerce.number().int().positive().default(90),
  isActive: z.boolean().default(true),
  isPopular: z.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0),
});

// Payment Schemas
export const orderSchema = z.object({
  packageId: idSchema,
  authorId: idSchema.optional(),
  amount: z.coerce.number().positive(),
  currency: z.string().length(3).default('NGN'),
  metadata: metadataSchema,
});

export const paymentSchema = z.object({
  orderId: idSchema,
  amount: z.coerce.number().positive(),
  currency: z.string().length(3).default('NGN'),
  provider: z.enum(['paystack', 'stripe']),
  providerReference: z.string().min(1),
  status: z.enum(['pending', 'success', 'failed', 'refunded', 'cancelled']),
  paidAt: z.coerce.date().optional().nullable(),
  metadata: metadataSchema,
});

export const invoiceSchema = z.object({
  orderId: idSchema,
  invoiceNumber: z.string().min(1),
  amount: z.coerce.number().positive(),
  taxAmount: z.coerce.number().nonnegative().default(0),
  totalAmount: z.coerce.number().positive(),
  currency: z.string().length(3).default('NGN'),
  status: z.enum(['draft', 'sent', 'paid', 'overdue', 'cancelled']).default('draft'),
  dueDate: z.coerce.date(),
  issuedAt: z.coerce.date().default(() => new Date()),
  items: z.array(z.object({
    description: z.string(),
    quantity: z.number().int().positive(),
    unitPrice: z.number().positive(),
    total: z.number().positive(),
  })).default([]),
});

// Document Schemas
export const documentSchema = z.object({
  projectId: idSchema,
  title: z.string().min(1).max(200).trim(),
  type: z.enum(['contract', 'cover_design', 'manuscript', 'invoice', 'report', 'marketing_asset', 'other']),
  fileUrl: z.string().url(),
  fileSize: z.number().positive(),
  fileType: z.string(),
  version: z.coerce.number().int().positive().default(1),
  isSigned: z.boolean().default(false),
  signedAt: z.coerce.date().optional().nullable(),
  signedBy: idSchema.optional().nullable(),
});

// Message Schemas
export const conversationSchema = z.object({
  projectId: idSchema.optional().nullable(),
  participantIds: z.array(idSchema).min(2, 'At least 2 participants required'),
  subject: z.string().max(200).optional().nullable(),
});

export const messageSchema = z.object({
  conversationId: idSchema,
  content: z.string().min(1, 'Message cannot be empty').max(10000),
  attachments: z.array(z.object({
    name: z.string(),
    url: z.string().url(),
    size: z.number().positive(),
    type: z.string(),
  })).default([]),
  replyToId: idSchema.optional().nullable(),
});

// Notification Schemas
export const notificationSchema = z.object({
  userId: idSchema,
  type: z.enum([
    'manuscript_submitted',
    'manuscript_approved',
    'manuscript_rejected',
    'project_stage_changed',
    'payment_received',
    'payment_failed',
    'message_received',
    'document_uploaded',
    'document_signed',
    'deadline_approaching',
    'system_announcement',
  ]),
  title: z.string().min(1).max(200),
  message: z.string().max(1000),
  data: metadataSchema,
  actionUrl: z.string().optional().nullable(),
  actionLabel: z.string().optional().nullable(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
});

// Admin Schemas
export const createUserSchema = z.object({
  email: emailSchema,
  fullName: nameSchema,
  role: z.enum(['author', 'editor', 'cover_designer', 'marketing', 'finance', 'admin']),
  sendInvite: z.boolean().default(true),
});

export const updateUserSchema = z.object({
  fullName: nameSchema.optional(),
  role: z.enum(['author', 'editor', 'cover_designer', 'marketing', 'finance', 'admin']).optional(),
  isActive: z.boolean().optional(),
  avatarUrl: urlSchema,
});

export const systemSettingsSchema = z.object({
  siteName: z.string().max(100).optional(),
  siteDescription: z.string().max(500).optional(),
  supportEmail: emailSchema.optional(),
  defaultPackageId: idSchema.optional().nullable(),
  maintenanceMode: z.boolean().optional(),
  allowRegistration: z.boolean().optional(),
  maxFileSize: z.number().positive().optional(),
  allowedFileTypes: z.array(z.string()).optional(),
  emailTemplates: z.record(z.string()).optional(),
});

// Validation helpers
export function validateSchema<T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; errors: z.ZodError } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return { success: false, errors: result.error };
}

export function formatZodError(error: z.ZodError): Record<string, string[]> {
  const formatted: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const path = issue.path.join('.');
    if (!formatted[path]) formatted[path] = [];
    formatted[path].push(issue.message);
  }
  return formatted;
}

export type SchemaInfer<T extends z.ZodSchema> = z.infer<T>;

export type LoginInput = SchemaInfer<typeof loginSchema>;
export type RegisterInput = SchemaInfer<typeof registerSchema>;
export type ForgotPasswordInput = SchemaInfer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = SchemaInfer<typeof resetPasswordSchema>;
export type UpdateProfileInput = SchemaInfer<typeof updateProfileSchema>;
export type ManuscriptInput = SchemaInfer<typeof manuscriptSchema>;
export type ProjectInput = SchemaInfer<typeof projectSchema>;
export type PackageInput = SchemaInfer<typeof packageSchema>;
export type OrderInput = SchemaInfer<typeof orderSchema>;
export type PaymentInput = SchemaInfer<typeof paymentSchema>;
export type InvoiceInput = SchemaInfer<typeof invoiceSchema>;
export type DocumentInput = SchemaInfer<typeof documentSchema>;
export type ConversationInput = SchemaInfer<typeof conversationSchema>;
export type MessageInput = SchemaInfer<typeof messageSchema>;
export type NotificationInput = SchemaInfer<typeof notificationSchema>;
export type CreateUserInput = SchemaInfer<typeof createUserSchema>;
export type UpdateUserInput = SchemaInfer<typeof updateUserSchema>;
export type SystemSettingsInput = SchemaInfer<typeof systemSettingsSchema>;
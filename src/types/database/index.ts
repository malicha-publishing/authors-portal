import { Database } from './generated';

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];

export type Author = Database['public']['Tables']['authors']['Row'];
export type AuthorInsert = Database['public']['Tables']['authors']['Insert'];
export type AuthorUpdate = Database['public']['Tables']['authors']['Update'];

export type Manuscript = Database['public']['Tables']['manuscripts']['Row'];
export type ManuscriptInsert = Database['public']['Tables']['manuscripts']['Insert'];
export type ManuscriptUpdate = Database['public']['Tables']['manuscripts']['Update'];

export type ManuscriptVersion = Database['public']['Tables']['manuscript_versions']['Row'];
export type ManuscriptVersionInsert = Database['public']['Tables']['manuscript_versions']['Insert'];

export type Project = Database['public']['Tables']['projects']['Row'];
export type ProjectInsert = Database['public']['Tables']['projects']['Insert'];
export type ProjectUpdate = Database['public']['Tables']['projects']['Update'];

export type ProjectStage = Database['public']['Tables']['project_stages']['Row'];
export type ProjectStageInsert = Database['public']['Tables']['project_stages']['Insert'];
export type ProjectStageUpdate = Database['public']['Tables']['project_stages']['Update'];

export type ProjectStageHistory = Database['public']['Tables']['project_stage_history']['Row'];
export type ProjectStageHistoryInsert = Database['public']['Tables']['project_stage_history']['Insert'];

export type ProjectTeam = Database['public']['Tables']['project_team']['Row'];
export type ProjectTeamInsert = Database['public']['Tables']['project_team']['Insert'];
export type ProjectTeamUpdate = Database['public']['Tables']['project_team']['Update'];

export type Package = Database['public']['Tables']['packages']['Row'];
export type PackageInsert = Database['public']['Tables']['packages']['Insert'];
export type PackageUpdate = Database['public']['Tables']['packages']['Update'];

export type PackageFeature = Database['public']['Tables']['package_features']['Row'];
export type PackageFeatureInsert = Database['public']['Tables']['package_features']['Insert'];

export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderInsert = Database['public']['Tables']['orders']['Insert'];
export type OrderUpdate = Database['public']['Tables']['orders']['Update'];

export type OrderItem = Database['public']['Tables']['order_items']['Row'];
export type OrderItemInsert = Database['public']['Tables']['order_items']['Insert'];

export type Invoice = Database['public']['Tables']['invoices']['Row'];
export type InvoiceInsert = Database['public']['Tables']['invoices']['Insert'];
export type InvoiceUpdate = Database['public']['Tables']['invoices']['Update'];

export type Payment = Database['public']['Tables']['payments']['Row'];
export type PaymentInsert = Database['public']['Tables']['payments']['Insert'];
export type PaymentUpdate = Database['public']['Tables']['payments']['Update'];

export type PaymentWebhook = Database['public']['Tables']['payment_webhooks']['Row'];
export type PaymentWebhookInsert = Database['public']['Tables']['payment_webhooks']['Insert'];

export type Document = Database['public']['Tables']['documents']['Row'];
export type DocumentInsert = Database['public']['Tables']['documents']['Insert'];
export type DocumentUpdate = Database['public']['Tables']['documents']['Update'];

export type DocumentVersion = Database['public']['Tables']['document_versions']['Row'];
export type DocumentVersionInsert = Database['public']['Tables']['document_versions']['Insert'];

export type DocumentSignature = Database['public']['Tables']['document_signatures']['Row'];
export type DocumentSignatureInsert = Database['public']['Tables']['document_signatures']['Insert'];

export type Conversation = Database['public']['Tables']['conversations']['Row'];
export type ConversationInsert = Database['public']['Tables']['conversations']['Insert'];

export type Message = Database['public']['Tables']['messages']['Row'];
export type MessageInsert = Database['public']['Tables']['messages']['Insert'];

export type MessageAttachment = Database['public']['Tables']['message_attachments']['Row'];
export type MessageAttachmentInsert = Database['public']['Tables']['message_attachments']['Insert'];

export type Notification = Database['public']['Tables']['notifications']['Row'];
export type NotificationInsert = Database['public']['Tables']['notifications']['Insert'];

export type NotificationPreference = Database['public']['Tables']['notification_preferences']['Row'];
export type NotificationPreferenceInsert = Database['public']['Tables']['notification_preferences']['Insert'];

export type MarketingCampaign = Database['public']['Tables']['marketing_campaigns']['Row'];
export type MarketingCampaignInsert = Database['public']['Tables']['marketing_campaigns']['Insert'];
export type MarketingCampaignUpdate = Database['public']['Tables']['marketing_campaigns']['Update'];

export type MarketingTask = Database['public']['Tables']['marketing_tasks']['Row'];
export type MarketingTaskInsert = Database['public']['Tables']['marketing_tasks']['Insert'];
export type MarketingTaskUpdate = Database['public']['Tables']['marketing_tasks']['Update'];

export type SocialPost = Database['public']['Tables']['social_posts']['Row'];
export type SocialPostInsert = Database['public']['Tables']['social_posts']['Insert'];
export type SocialPostUpdate = Database['public']['Tables']['social_posts']['Update'];

export type PressKit = Database['public']['Tables']['press_kits']['Row'];
export type PressKitInsert = Database['public']['Tables']['press_kits']['Insert'];
export type PressKitUpdate = Database['public']['Tables']['press_kits']['Update'];

export type AnalyticsEvent = Database['public']['Tables']['analytics_events']['Row'];
export type AnalyticsEventInsert = Database['public']['Tables']['analytics_events']['Insert'];

export type AuditLog = Database['public']['Tables']['audit_logs']['Row'];
export type AuditLogInsert = Database['public']['Tables']['audit_logs']['Insert'];

export type SystemSetting = Database['public']['Tables']['system_settings']['Row'];
export type SystemSettingInsert = Database['public']['Tables']['system_settings']['Insert'];
export type SystemSettingUpdate = Database['public']['Tables']['system_settings']['Update'];

export type FeatureFlag = Database['public']['Tables']['feature_flags']['Row'];
export type FeatureFlagInsert = Database['public']['Tables']['feature_flags']['Insert'];
export type FeatureFlagUpdate = Database['public']['Tables']['feature_flags']['Update'];

export type Role = Database['public']['Tables']['roles']['Row'];
export type UserRole = Database['public']['Tables']['user_roles']['Row'];

// Extended types with relations
export type AuthorWithProfile = Author & {
  profile: Profile;
};

export type ManuscriptWithAuthor = Manuscript & {
  author: AuthorWithProfile;
};

export type ProjectWithDetails = Project & {
  manuscript: ManuscriptWithAuthor;
  current_stage: ProjectStage;
  team: (ProjectTeam & { profile: Profile; role: Role })[];
  documents: Document[];
};

export type OrderWithDetails = Order & {
  items: (OrderItem & { package: Package })[];
  invoice: Invoice | null;
  payments: Payment[];
};

export type ConversationWithMessages = Conversation & {
  messages: (Message & { sender: Profile; attachments: MessageAttachment[] })[];
  participants: Profile[];
};

export type NotificationWithActor = Notification & {
  actor: Profile | null;
};

// Enums
export type ManuscriptStatus = 'draft' | 'submitted' | 'under_review' | 'revision_requested' | 'accepted' | 'rejected' | 'published';
export type ProjectStatus = 'active' | 'on_hold' | 'completed' | 'cancelled';
export type ProjectStageType = 'manuscript_assessment' | 'editing' | 'cover_design' | 'typesetting' | 'proofreading' | 'printing' | 'distribution' | 'marketing' | 'completed';
export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled' | 'refunded';
export type PaymentStatus = 'pending' | 'successful' | 'failed' | 'refunded';
export type PaymentProvider = 'paystack' | 'stripe' | 'bank_transfer' | 'manual';
export type DocumentType = 'manuscript' | 'contract' | 'cover_design' | 'invoice' | 'report' | 'marketing_asset' | 'press_kit' | 'other';
export type MessageType = 'text' | 'file' | 'system' | 'notification';
export type NotificationType = 'manuscript_submitted' | 'manuscript_status_changed' | 'project_stage_changed' | 'payment_received' | 'payment_failed' | 'document_uploaded' | 'document_signed' | 'message_received' | 'mention' | 'deadline_approaching' | 'system_announcement' | 'marketing_task_assigned';
export type CampaignStatus = 'draft' | 'active' | 'paused' | 'completed' | 'cancelled';
export type TaskStatus = 'todo' | 'in_progress' | 'review' | 'done';
export type SocialPlatform = 'twitter' | 'linkedin' | 'instagram' | 'facebook' | 'tiktok';
export type PostStatus = 'draft' | 'scheduled' | 'published' | 'failed';

// Constants
export const MANUSCRIPT_STATUSES: ManuscriptStatus[] = ['draft', 'submitted', 'under_review', 'revision_requested', 'accepted', 'rejected', 'published'];
export const PROJECT_STATUSES: ProjectStatus[] = ['active', 'on_hold', 'completed', 'cancelled'];
export const PROJECT_STAGES: ProjectStageType[] = ['manuscript_assessment', 'editing', 'cover_design', 'typesetting', 'proofreading', 'printing', 'distribution', 'marketing', 'completed'];
export const ORDER_STATUSES: OrderStatus[] = ['pending', 'processing', 'completed', 'cancelled', 'refunded'];
export const PAYMENT_STATUSES: PaymentStatus[] = ['pending', 'successful', 'failed', 'refunded'];
export const DOCUMENT_TYPES: DocumentType[] = ['manuscript', 'contract', 'cover_design', 'invoice', 'report', 'marketing_asset', 'press_kit', 'other'];
export const MESSAGE_TYPES: MessageType[] = ['text', 'file', 'system', 'notification'];
export const NOTIFICATION_TYPES: NotificationType[] = ['manuscript_submitted', 'manuscript_status_changed', 'project_stage_changed', 'payment_received', 'payment_failed', 'document_uploaded', 'document_signed', 'message_received', 'mention', 'deadline_approaching', 'system_announcement', 'marketing_task_assigned'];
export const CAMPAIGN_STATUSES: CampaignStatus[] = ['draft', 'active', 'paused', 'completed', 'cancelled'];
export const TASK_STATUSES: TaskStatus[] = ['todo', 'in_progress', 'review', 'done'];
export const SOCIAL_PLATFORMS: SocialPlatform[] = ['twitter', 'linkedin', 'instagram', 'facebook', 'tiktok'];
export const POST_STATUSES: PostStatus[] = ['draft', 'scheduled', 'published', 'failed'];
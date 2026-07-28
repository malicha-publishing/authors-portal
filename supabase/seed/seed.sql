-- Malicha Authors Portal - Seed Data
-- Version: 1.0.0
-- Description: Initial seed data for development

-- ============================================
-- SYSTEM SETTINGS
-- ============================================

INSERT INTO public.system_settings (key, value, description, is_public) VALUES
    ('site_name', '"Malicha Authors Portal"', 'Site name displayed in UI', true),
    ('site_description', '"Professional self-service publishing platform for authors"', 'Site description for SEO', true),
    ('support_email', '"support@malichapublishing.com"', 'Support contact email', true),
    ('default_currency', '"NGN"', 'Default currency for pricing', true),
    ('max_file_size_mb', '50', 'Maximum file upload size in MB', false),
    ('allowed_file_types', '["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "image/jpeg", "image/png", "image/webp"]', 'Allowed file MIME types', false),
    ('maintenance_mode', 'false', 'Enable maintenance mode', false),
    ('allow_registration', 'true', 'Allow new user registration', true),
    ('default_package_id', 'null', 'Default package for new authors', false),
    ('royalty_percentage', '70', 'Default author royalty percentage', false),
    ('platform_fee_percentage', '30', 'Platform fee percentage', false);

-- ============================================
-- FEATURE FLAGS
-- ============================================

INSERT INTO public.feature_flags (key, enabled, description, rollout_percentage, target_roles) VALUES
    ('launchpad', true, 'LaunchPad marketing tools', 100, '["author", "marketing", "admin", "super_admin"]'),
    ('analytics', true, 'Analytics dashboard', 100, '["author", "marketing", "finance", "admin", "super_admin"]'),
    ('realtime_notifications', true, 'Real-time notifications via Supabase Realtime', 100, '["author", "editor", "cover_designer", "marketing", "finance", "admin", "super_admin"]'),
    ('stripe_payments', false, 'Stripe payment integration (USD)', 0, '["admin", "super_admin"]'),
    ('google_auth', false, 'Google OAuth authentication', 0, '["author", "editor", "cover_designer", "marketing", "finance", "admin", "super_admin"]'),
    ('microsoft_auth', false, 'Microsoft OAuth authentication', 0, '["author", "editor", "cover_designer", "marketing", "finance", "admin", "super_admin"]'),
    ('audiobook_production', false, 'Audiobook production service', 0, '["admin", "super_admin"]'),
    ('ai_editing_assist', false, 'AI-powered editing assistance', 0, '["editor", "admin", "super_admin"]');

-- ============================================
-- PACKAGES
-- ============================================

INSERT INTO public.packages (id, name, slug, description, short_description, price, currency, billing_cycle, features, deliverables, max_revisions, timeline_days, is_active, is_popular, sort_order) VALUES
    (uuid_generate_v4(), 'Essential', 'essential', 
     'Perfect for first-time authors who want professional publishing without the complexity. Our Essential package covers all the fundamentals to get your book from manuscript to marketplace.',
     'Essential publishing for new authors',
     15000000, 'NGN', 'one_time',
     ARRAY[
         'Professional manuscript assessment',
         'Two rounds of editorial review',
         'Custom cover design (2 concepts)',
         'ISBN assignment and registration',
         'Print-ready PDF and ePub files',
         'Basic distribution to major retailers',
         '3 months marketing support',
         'Author dashboard access'
     ],
     ARRAY[
         'Manuscript assessment report',
         'Edited manuscript (Word + PDF)',
         'Cover design files (print + digital)',
         'ISBN certificate',
         'Print-ready interior PDF',
         'ePub and Mobi files',
         'Distribution confirmation',
         'Marketing starter kit'
     ],
     3, 90, true, false, 1),

    (uuid_generate_v4(), 'Professional', 'professional',
     'Our most popular package for serious authors. Includes comprehensive editing, premium cover design, professional typesetting, and extended marketing support to maximize your book\'s reach.',
     'Complete publishing with marketing',
     35000000, 'NGN', 'one_time',
     ARRAY[
         'Everything in Essential',
         'Comprehensive developmental editing (4 rounds)',
         'Premium cover design (5 concepts + revisions)',
         'Professional typesetting and layout',
         'Ebook conversion (ePub, Mobi, PDF)',
         'Global distribution (Amazon, Barnes & Noble, etc.)',
         '6 months dedicated marketing support',
         'Author website (1 year hosting)',
         'Press kit creation',
         'Advance review copy (ARC) program'
     ],
     ARRAY[
         'All Essential deliverables',
         'Developmental editing report',
         'Premium cover design files',
         'Professionally typeset interior',
         'Multiple ebook formats',
         'Global distribution report',
         'Marketing campaign plan',
         'Author website',
         'Press kit (digital + print)',
         'ARC distribution list'
     ],
     5, 120, true, true, 2),

    (uuid_generate_v4(), 'Premium', 'premium',
     'Full-service publishing with maximum impact. Includes developmental editing, custom illustrations, audiobook production, advanced marketing campaigns, media outreach, and book launch event planning.',
     'Full-service with audiobook & PR',
     75000000, 'NGN', 'one_time',
     ARRAY[
         'Everything in Professional',
         'Developmental editing with ghostwriting option',
         'Custom illustrations and graphics',
         'Audiobook production and narration',
         'Advanced marketing campaign (3 months)',
         'Media outreach and PR campaign',
         'Book launch event planning',
         '12 months marketing support',
         'Royalty management dashboard',
         'Priority support line',
         'Translation rights management',
         'Foreign rights representation'
     ],
     ARRAY[
         'All Professional deliverables',
         'Developmental editing manuscript',
         'Custom illustration files',
         'Audiobook files (MP3 + distribution)',
         'Comprehensive marketing report',
         'Media coverage report',
         'Launch event materials',
         'Royalty dashboard access',
         'Translation rights catalog',
         'Foreign rights proposals'
     ],
     10, 180, true, false, 3);

-- Get package IDs for features
DO $$
DECLARE
    essential_id UUID;
    professional_id UUID;
    premium_id UUID;
BEGIN
    SELECT id INTO essential_id FROM public.packages WHERE slug = 'essential';
    SELECT id INTO professional_id FROM public.packages WHERE slug = 'professional';
    SELECT id INTO premium_id FROM public.packages WHERE slug = 'premium';

    -- Essential features
    INSERT INTO public.package_features (package_id, feature_name, feature_description, is_included, sort_order) VALUES
        (essential_id, 'Manuscript Assessment', 'Professional evaluation of your manuscript', true, 1),
        (essential_id, 'Editorial Review (2 rounds)', 'Two rounds of professional editing', true, 2),
        (essential_id, 'Cover Design (2 concepts)', 'Two unique cover design concepts', true, 3),
        (essential_id, 'ISBN Assignment', 'Official ISBN registration', true, 4),
        (essential_id, 'Print & Digital Files', 'Print-ready PDF and ePub files', true, 5),
        (essential_id, 'Basic Distribution', 'Major online retailers', true, 6),
        (essential_id, 'Marketing Support (3 months)', 'Guidance and templates', true, 7);

    -- Professional features
    INSERT INTO public.package_features (package_id, feature_name, feature_description, is_included, sort_order) VALUES
        (professional_id, 'All Essential Features', 'Includes everything in Essential package', true, 1),
        (professional_id, 'Developmental Editing (4 rounds)', 'Deep structural and content editing', true, 2),
        (professional_id, 'Premium Cover Design (5 concepts)', 'Five unique concepts with revisions', true, 3),
        (professional_id, 'Professional Typesetting', 'Industry-standard interior layout', true, 4),
        (professional_id, 'Ebook Conversion', 'ePub, Mobi, and optimized PDF', true, 5),
        (professional_id, 'Global Distribution', 'Amazon, B&N, Apple Books, Kobo, libraries', true, 6),
        (professional_id, 'Marketing Support (6 months)', 'Dedicated marketing consultant', true, 7),
        (professional_id, 'Author Website', 'Professional website with 1 year hosting', true, 8),
        (professional_id, 'Press Kit Creation', 'Digital and print press materials', true, 9),
        (professional_id, 'ARC Program', 'Advance review copy distribution', true, 10);

    -- Premium features
    INSERT INTO public.package_features (package_id, feature_name, feature_description, is_included, sort_order) VALUES
        (premium_id, 'All Professional Features', 'Includes everything in Professional package', true, 1),
        (premium_id, 'Developmental Editing + Ghostwriting', 'Deep editing with writing assistance option', true, 2),
        (premium_id, 'Custom Illustrations', 'Original artwork and graphics for your book', true, 3),
        (premium_id, 'Audiobook Production', 'Professional narration and distribution', true, 4),
        (premium_id, 'Advanced Marketing Campaign', '3-month multi-channel campaign', true, 5),
        (premium_id, 'Media Outreach & PR', 'Press releases, interviews, features', true, 6),
        (premium_id, 'Book Launch Event', 'Virtual or physical launch planning', true, 7),
        (premium_id, 'Marketing Support (12 months)', 'Year-long dedicated support', true, 8),
        (premium_id, 'Royalty Dashboard', 'Real-time sales and earnings tracking', true, 9),
        (premium_id, 'Priority Support', 'Direct line to publishing team', true, 10),
        (premium_id, 'Translation Rights', 'International rights management', true, 11),
        (premium_id, 'Foreign Rights Representation', 'Pitching to international publishers', true, 12);
END $$;

-- ============================================
-- PROJECT STAGES
-- ============================================

INSERT INTO public.project_stages (name, slug, description, order_index, estimated_days, required_roles, deliverables) VALUES
    ('Manuscript Assessment', 'manuscript_assessment', 'Initial evaluation of manuscript quality, market fit, and required editing level', 1, 7, ARRAY['editor'], ARRAY['Assessment report', 'Editing recommendation']),
    ('Developmental Editing', 'developmental_editing', 'Structural and content editing for organization, flow, and clarity', 2, 21, ARRAY['editor'], ARRAY['Edited manuscript', 'Developmental edit letter']),
    ('Copy Editing', 'copy_editing', 'Line-by-line editing for grammar, style, and consistency', 3, 14, ARRAY['editor'], ARRAY['Copy-edited manuscript', 'Style sheet']),
    ('Cover Design', 'cover_design', 'Creation of book cover including front, spine, and back', 4, 14, ARRAY['cover_designer'], ARRAY['Cover concepts', 'Final cover files (print + digital)']),
    ('Typesetting & Layout', 'typesetting', 'Professional interior layout and typesetting', 5, 14, ARRAY['editor'], ARRAY['Typeset PDF', 'Ebook files (ePub, Mobi)']),
    ('Proofreading', 'proofreading', 'Final quality check for errors before printing', 6, 7, ARRAY['editor'], ARRAY['Proofreading report', 'Final corrected files']),
    ('Printing Coordination', 'printing', 'Coordination with printing partners for physical copies', 7, 21, ARRAY['admin'], ARRAY['Print quote', 'Proof copy approval', 'Print run confirmation']),
    ('Distribution Setup', 'distribution', 'Setup across all distribution channels', 8, 7, ARRAY['admin'], ARRAY['Distribution confirmation', 'Retailer links']),
    ('Marketing Launch', 'marketing', 'Marketing campaign execution and launch', 9, 30, ARRAY['marketing'], ARRAY['Marketing plan', 'Social media kit', 'Press kit', 'Launch report']),
    ('Completed', 'completed', 'Project completed and book published', 10, 0, ARRAY[], ARRAY['Final project report', 'Royalty setup']);

-- ============================================
-- STORAGE BUCKETS (configured via Supabase Dashboard)
-- ============================================
-- Note: Buckets are created via Supabase Dashboard or CLI
-- This is documentation for the required buckets:
-- manuscripts (private)
-- contracts (private)
-- covers (private)
-- invoices (private)
-- reports (private)
-- marketing-assets (private)
-- avatars (public)
-- public-assets (public)

-- ============================================
-- SAMPLE ADMIN USER (created via Auth UI)
-- ============================================
-- After creating admin user in Supabase Auth:
-- INSERT INTO public.profiles (id, email, full_name, is_active) VALUES ('admin-user-uuid', 'admin@malichapublishing.com', 'System Administrator', true);
-- INSERT INTO public.user_roles (user_id, role_id) VALUES ('admin-user-uuid', (SELECT id FROM public.roles WHERE name = 'super_admin'));
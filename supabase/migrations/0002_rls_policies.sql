-- Malicha Authors Portal - RLS Policies Migration
-- Version: 1.0.0
-- Description: Row Level Security policies for all tables

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.authors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.manuscripts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.manuscript_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_stage_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_team ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_webhooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.document_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.document_signatures ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.message_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketing_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketing_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.press_kits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feature_flags ENABLE ROW LEVEL SECURITY;

-- ============================================
-- HELPER FUNCTIONS
-- ============================================

-- Get current user's role
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    user_role TEXT;
BEGIN
    SELECT r.name INTO user_role
    FROM public.user_roles ur
    JOIN public.roles r ON r.id = ur.role_id
    WHERE ur.user_id = auth.uid()
    ORDER BY 
        CASE r.name 
            WHEN 'super_admin' THEN 7
            WHEN 'admin' THEN 6
            WHEN 'finance' THEN 5
            WHEN 'editor' THEN 4
            WHEN 'marketing' THEN 3
            WHEN 'cover_designer' THEN 2
            ELSE 1
        END DESC
    LIMIT 1;
    
    RETURN COALESCE(user_role, 'author');
END;
$$;

-- Check if user has specific role
CREATE OR REPLACE FUNCTION public.has_role(role_name TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.user_roles ur
        JOIN public.roles r ON r.id = ur.role_id
        WHERE ur.user_id = auth.uid() AND r.name = role_name
    );
END;
$$;

-- Check if user is admin or super_admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN public.has_role('admin') OR public.has_role('super_admin');
END;
$$;

-- Check if user is staff (any role above author)
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN public.has_role('editor') OR public.has_role('cover_designer') 
        OR public.has_role('marketing') OR public.has_role('finance')
        OR public.has_role('admin') OR public.has_role('super_admin');
END;
$$;

-- Check if user can access project
CREATE OR REPLACE FUNCTION public.can_access_project(project_uuid()
RETURNS UUID
LANGUAGE sql
STABLE
AS $$ SELECT auth.uid(); $$;

CREATE OR REPLACE FUNCTION public.can_access_project(project_uuid UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    result BOOLEAN;
BEGIN
    -- Admin/staff can access all projects
    IF public.is_staff() THEN
        RETURN TRUE;
    END IF;
    
    -- Author can access their own projects
    SELECT EXISTS (
        SELECT 1 FROM public.projects p
        JOIN public.authors a ON a.id = p.author_id
        WHERE p.id = project_uuid AND a.user_id = auth.uid()
    ) INTO result;
    
    IF result THEN
        RETURN TRUE;
    END IF;
    
    -- Team members can access assigned projects
    SELECT EXISTS (
        SELECT 1 FROM public.project_team pt
        WHERE pt.project_id = project_uuid AND pt.user_id = auth.uid()
    ) INTO result;
    
    RETURN result;
END;
$$;

-- ============================================
-- PROFILES POLICIES
-- ============================================

-- Users can read their own profile
CREATE POLICY "profiles_select_own" ON public.profiles
    FOR SELECT USING (id = auth.uid());

-- Users can update their own profile
CREATE POLICY "profiles_update_own" ON public.profiles
    FOR UPDATE USING (id = auth.uid()) WITH CHECK (id = auth.uid());

-- Admins can read all profiles
CREATE POLICY "profiles_select_admin" ON public.profiles
    FOR SELECT USING (public.is_admin());

-- Admins can update all profiles
CREATE POLICY "profiles_update_admin" ON public.profiles
    FOR UPDATE USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Admins can insert profiles (for user creation)
CREATE POLICY "profiles_insert_admin" ON public.profiles
    FOR INSERT WITH CHECK (public.is_admin());

-- ============================================
-- USER_ROLES POLICIES
-- ============================================

-- Users can read their own roles
CREATE POLICY "user_roles_select_own" ON public.user_roles
    FOR SELECT USING (user_id = auth.uid());

-- Admins can manage all roles
CREATE POLICY "user_roles_all_admin" ON public.user_roles
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- AUTHORS POLICIES
-- ============================================

-- Authors can read their own profile
CREATE POLICY "authors_select_own" ON public.authors
    FOR SELECT USING (user_id = auth.uid());

-- Authors can update their own profile
CREATE POLICY "authors_update_own" ON public.authors
    FOR UPDATE USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- Authors can insert their own profile (on registration)
CREATE POLICY "authors_insert_own" ON public.authors
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- Admins can manage all authors
CREATE POLICY "authors_all_admin" ON public.authors
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Staff can read all authors
CREATE POLICY "authors_select_staff" ON public.authors
    FOR SELECT USING (public.is_staff());

-- ============================================
-- MANUSCRIPTS POLICIES
-- ============================================

-- Authors can manage their own manuscripts
CREATE POLICY "manuscripts_all_own" ON public.manuscripts
    FOR ALL USING (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    ) WITH CHECK (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    );

-- Staff can read all manuscripts
CREATE POLICY "manuscripts_select_staff" ON public.manuscripts
    FOR SELECT USING (public.is_staff());

-- Editors can update assigned manuscripts
CREATE POLICY "manuscripts_update_editor" ON public.manuscripts
    FOR UPDATE USING (
        public.has_role('editor') AND
        id IN (
            SELECT m.id FROM public.manuscripts m
            JOIN public.projects p ON p.manuscript_id = m.id
            JOIN public.project_team pt ON pt.project_id = p.id
            WHERE pt.user_id = auth.uid() AND pt.role_id = (SELECT id FROM public.roles WHERE name = 'editor')
        )
    ) WITH CHECK (
        public.has_role('editor') AND
        id IN (
            SELECT m.id FROM public.manuscripts m
            JOIN public.projects p ON p.manuscript_id = m.id
            JOIN public.project_team pt ON pt.project_id = p.id
            WHERE pt.user_id = auth.uid() AND pt.role_id = (SELECT id FROM public.roles WHERE name = 'editor')
        )
    );

-- ============================================
-- MANUSCRIPT_VERSIONS POLICIES
-- ============================================

CREATE POLICY "manuscript_versions_select_own" ON public.manuscript_versions
    FOR SELECT USING (
        manuscript_id IN (SELECT id FROM public.manuscripts WHERE author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid()))
    );

CREATE POLICY "manuscript_versions_insert_own" ON public.manuscript_versions
    FOR INSERT WITH CHECK (
        manuscript_id IN (SELECT id FROM public.manuscripts WHERE author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid()))
    );

CREATE POLICY "manuscript_versions_select_staff" ON public.manuscript_versions
    FOR SELECT USING (public.is_staff());

-- ============================================
-- PROJECTS POLICIES
-- ============================================

-- Authors can read their own projects
CREATE POLICY "projects_select_own" ON public.projects
    FOR SELECT USING (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    );

-- Authors can update their own projects (limited fields)
CREATE POLICY "projects_update_own" ON public.projects
    FOR UPDATE USING (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    ) WITH CHECK (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    );

-- Staff can read all projects
CREATE POLICY "projects_select_staff" ON public.projects
    FOR SELECT USING (public.is_staff());

-- Staff can update projects they're assigned to
CREATE POLICY "projects_update_staff" ON public.projects
    FOR UPDATE USING (
        public.is_staff() AND
        id IN (SELECT project_id FROM public.project_team WHERE user_id = auth.uid())
    ) WITH CHECK (
        public.is_staff() AND
        id IN (SELECT project_id FROM public.project_team WHERE user_id = auth.uid())
    );

-- Admins can manage all projects
CREATE POLICY "projects_all_admin" ON public.projects
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- PROJECT_STAGES POLICIES
-- ============================================

-- Everyone can read active stages
CREATE POLICY "project_stages_select_active" ON public.project_stages
    FOR SELECT USING (is_active = TRUE);

-- Admins can manage stages
CREATE POLICY "project_stages_all_admin" ON public.project_stages
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- PROJECT_STAGE_HISTORY POLICIES
-- ============================================

CREATE POLICY "project_stage_history_select_access" ON public.project_stage_history
    FOR SELECT USING (
        public.can_access_project(project_id)
    );

CREATE POLICY "project_stage_history_insert_staff" ON public.project_stage_history
    FOR INSERT WITH CHECK (
        public.is_staff() AND
        project_id IN (SELECT project_id FROM public.project_team WHERE user_id = auth.uid())
    );

CREATE POLICY "project_stage_history_update_staff" ON public.project_stage_history
    FOR UPDATE USING (
        public.is_staff() AND
        project_id IN (SELECT project_id FROM public.project_team WHERE user_id = auth.uid())
    ) WITH CHECK (
        public.is_staff() AND
        project_id IN (SELECT project_id FROM public.project_team WHERE user_id = auth.uid())
    );

-- ============================================
-- PROJECT_TEAM POLICIES
-- ============================================

CREATE POLICY "project_team_select_access" ON public.project_team
    FOR SELECT USING (
        public.can_access_project(project_id)
    );

CREATE POLICY "project_team_manage_admin" ON public.project_team
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- PACKAGES POLICIES
-- ============================================

-- Everyone can read active packages
CREATE POLICY "packages_select_active" ON public.packages
    FOR SELECT USING (is_active = TRUE);

-- Admins can manage packages
CREATE POLICY "packages_all_admin" ON public.packages
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- PACKAGE_FEATURES POLICIES
-- ============================================

CREATE POLICY "package_features_select_active" ON public.package_features
    FOR SELECT USING (
        package_id IN (SELECT id FROM public.packages WHERE is_active = TRUE)
    );

CREATE POLICY "package_features_all_admin" ON public.package_features
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- ORDERS POLICIES
-- ============================================

-- Authors can read their own orders
CREATE POLICY "orders_select_own" ON public.orders
    FOR SELECT USING (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    );

-- Authors can create orders
CREATE POLICY "orders_insert_own" ON public.orders
    FOR INSERT WITH CHECK (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    );

-- Finance staff can read all orders
CREATE POLICY "orders_select_finance" ON public.orders
    FOR SELECT USING (public.has_role('finance') OR public.is_admin());

-- Admins can manage all orders
CREATE POLICY "orders_all_admin" ON public.orders
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- ORDER_ITEMS POLICIES
-- ============================================

CREATE POLICY "order_items_select_own" ON public.order_items
    FOR SELECT USING (
        order_id IN (SELECT id FROM public.orders WHERE author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid()))
    );

CREATE POLICY "order_items_all_admin" ON public.order_items
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- INVOICES POLICIES
-- ============================================

CREATE POLICY "invoices_select_own" ON public.invoices
    FOR SELECT USING (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    );

CREATE POLICY "invoices_select_finance" ON public.invoices
    FOR SELECT USING (public.has_role('finance') OR public.is_admin());

CREATE POLICY "invoices_all_admin" ON public.invoices
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- PAYMENTS POLICIES
-- ============================================

CREATE POLICY "payments_select_own" ON public.payments
    FOR SELECT USING (
        author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
    );

CREATE POLICY "payments_select_finance" ON public.payments
    FOR SELECT USING (public.has_role('finance') OR public.is_admin());

CREATE POLICY "payments_all_admin" ON public.payments
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- PAYMENT_WEBHOOKS POLICIES
-- ============================================

CREATE POLICY "payment_webhooks_admin" ON public.payment_webhooks
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- DOCUMENTS POLICIES
-- ============================================

-- Users can read documents for projects they have access to
CREATE POLICY "documents_select_access" ON public.documents
    FOR SELECT USING (
        public.can_access_project(project_id)
    );

-- Authors can upload documents to their projects
CREATE POLICY "documents_insert_own" ON public.documents
    FOR INSERT WITH CHECK (
        project_id IN (
            SELECT id FROM public.projects 
            WHERE author_id IN (SELECT id FROM public.authors WHERE user_id = auth.uid())
        )
    );

-- Staff can upload documents to assigned projects
CREATE POLICY "documents_insert_staff" ON public.documents
    FOR INSERT WITH CHECK (
        public.is_staff() AND
        project_id IN (SELECT project_id FROM public.project_team WHERE user_id = auth.uid())
    );

-- Admins can manage all documents
CREATE POLICY "documents_all_admin" ON public.documents
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- DOCUMENT_VERSIONS POLICIES
-- ============================================

CREATE POLICY "document_versions_select_access" ON public.document_versions
    FOR SELECT USING (
        document_id IN (SELECT id FROM public.documents WHERE public.can_access_project(project_id))
    );

CREATE POLICY "document_versions_insert_access" ON public.document_versions
    FOR INSERT WITH CHECK (
        document_id IN (SELECT id FROM public.documents WHERE public.can_access_project(project_id))
    );

-- ============================================
-- DOCUMENT_SIGNATURES POLICIES
-- ============================================

CREATE POLICY "document_signatures_select_own" ON public.document_signatures
    FOR SELECT USING (signer_id = auth.uid());

CREATE POLICY "document_signatures_insert_own" ON public.document_signatures
    FOR INSERT WITH CHECK (signer_id = auth.uid());

CREATE POLICY "document_signatures_select_access" ON public.document_signatures
    FOR SELECT USING (
        document_id IN (SELECT id FROM public.documents WHERE public.can_access_project(project_id))
    );

-- ============================================
-- CONVERSATIONS POLICIES
-- ============================================

CREATE POLICY "conversations_select_participant" ON public.conversations
    FOR SELECT USING (
        auth.uid() = ANY(participant_ids)
    );

CREATE POLICY "conversations_insert_own" ON public.conversations
    FOR INSERT WITH CHECK (
        auth.uid() = ANY(participant_ids)
    );

CREATE POLICY "conversations_update_participant" ON public.conversations
    FOR UPDATE USING (
        auth.uid() = ANY(participant_ids)
    ) WITH CHECK (
        auth.uid() = ANY(participant_ids)
    );

-- ============================================
-- MESSAGES POLICIES
-- ============================================

CREATE POLICY "messages_select_participant" ON public.messages
    FOR SELECT USING (
        conversation_id IN (
            SELECT id FROM public.conversations WHERE auth.uid() = ANY(participant_ids)
        )
    );

CREATE POLICY "messages_insert_participant" ON public.messages
    FOR INSERT WITH CHECK (
        sender_id = auth.uid() AND
        conversation_id IN (
            SELECT id FROM public.conversations WHERE auth.uid() = ANY(participant_ids)
        )
    );

CREATE POLICY "messages_update_own" ON public.messages
    FOR UPDATE USING (sender_id = auth.uid()) WITH CHECK (sender_id = auth.uid());

-- ============================================
-- MESSAGE_ATTACHMENTS POLICIES
-- ============================================

CREATE POLICY "message_attachments_select_participant" ON public.message_attachments
    FOR SELECT USING (
        message_id IN (
            SELECT id FROM public.messages 
            WHERE conversation_id IN (
                SELECT id FROM public.conversations WHERE auth.uid() = ANY(participant_ids)
            )
        )
    );

-- ============================================
-- NOTIFICATIONS POLICIES
-- ============================================

CREATE POLICY "notifications_select_own" ON public.notifications
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "notifications_update_own" ON public.notifications
    FOR UPDATE USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE POLICY "notifications_insert_system" ON public.notifications
    FOR INSERT WITH CHECK (public.is_admin() OR public.has_role('finance'));

CREATE POLICY "notifications_all_admin" ON public.notifications
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- NOTIFICATION_PREFERENCES POLICIES
-- ============================================

CREATE POLICY "notification_preferences_own" ON public.notification_preferences
    FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- ============================================
-- MARKETING_CAMPAIGNS POLICIES
-- ============================================

CREATE POLICY "marketing_campaigns_select_access" ON public.marketing_campaigns
    FOR SELECT USING (public.can_access_project(project_id));

CREATE POLICY "marketing_campaigns_manage_marketing" ON public.marketing_campaigns
    FOR ALL USING (
        public.has_role('marketing') OR public.is_admin()
    ) WITH CHECK (
        public.has_role('marketing') OR public.is_admin()
    );

-- ============================================
-- MARKETING_TASKS POLICIES
-- ============================================

CREATE POLICY "marketing_tasks_select_access" ON public.marketing_tasks
    FOR SELECT USING (
        campaign_id IN (
            SELECT id FROM public.marketing_campaigns WHERE public.can_access_project(project_id)
        )
    );

CREATE POLICY "marketing_tasks_manage_assignee" ON public.marketing_tasks
    FOR ALL USING (
        assignee_id = auth.uid() OR public.has_role('marketing') OR public.is_admin()
    ) WITH CHECK (
        assignee_id = auth.uid() OR public.has_role('marketing') OR public.is_admin()
    );

-- ============================================
-- SOCIAL_POSTS POLICIES
-- ============================================

CREATE POLICY "social_posts_select_access" ON public.social_posts
    FOR SELECT USING (
        campaign_id IN (
            SELECT id FROM public.marketing_campaigns WHERE public.can_access_project(project_id)
        )
    );

CREATE POLICY "social_posts_manage_marketing" ON public.social_posts
    FOR ALL USING (
        public.has_role('marketing') OR public.is_admin()
    ) WITH CHECK (
        public.has_role('marketing') OR public.is_admin()
    );

-- ============================================
-- PRESS_KITS POLICIES
-- ============================================

CREATE POLICY "press_kits_select_access" ON public.press_kits
    FOR SELECT USING (public.can_access_project(project_id));

CREATE POLICY "press_kits_manage_marketing" ON public.press_kits
    FOR ALL USING (
        public.has_role('marketing') OR public.is_admin()
    ) WITH CHECK (
        public.has_role('marketing') OR public.is_admin()
    );

-- ============================================
-- ANALYTICS_EVENTS POLICIES
-- ============================================

CREATE POLICY "analytics_events_select_access" ON public.analytics_events
    FOR SELECT USING (
        public.can_access_project(project_id) OR
        public.has_role('marketing') OR
        public.has_role('finance') OR
        public.is_admin()
    );

CREATE POLICY "analytics_events_insert_own" ON public.analytics_events
    FOR INSERT WITH CHECK (
        user_id = auth.uid() OR user_id IS NULL
    );

-- ============================================
-- AUDIT_LOGS POLICIES
-- ============================================

CREATE POLICY "audit_logs_select_admin" ON public.audit_logs
    FOR SELECT USING (public.is_admin());

-- ============================================
-- SYSTEM_SETTINGS POLICIES
-- ============================================

CREATE POLICY "system_settings_select_public" ON public.system_settings
    FOR SELECT USING (is_public = TRUE);

CREATE POLICY "system_settings_all_admin" ON public.system_settings
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================
-- FEATURE_FLAGS POLICIES
-- ============================================

CREATE POLICY "feature_flags_select_all" ON public.feature_flags
    FOR SELECT USING (true);

CREATE POLICY "feature_flags_all_admin" ON public.feature_flags
    FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
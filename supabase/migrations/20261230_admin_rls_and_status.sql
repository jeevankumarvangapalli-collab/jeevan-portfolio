
-- ============================================================
-- VANGAPALLI JEEVAN KUMAR - PORTFOLIO DATABASE SECURITY
-- Supabase Admin RLS Migration
-- ============================================================

-- 1. Add required columns

ALTER TABLE public.client_enquiries
ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'New';

ALTER TABLE public.client_enquiries
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();


-- 2. Normalize existing enquiry statuses

UPDATE public.client_enquiries
SET status = CASE LOWER(TRIM(status))
    WHEN 'new' THEN 'New'
    WHEN 'contacted' THEN 'Contacted'
    WHEN 'in progress' THEN 'In Progress'
    WHEN 'completed' THEN 'Completed'
    ELSE 'New'
END;

ALTER TABLE public.client_enquiries
ALTER COLUMN status SET DEFAULT 'New';


-- 3. Add status validation constraint

ALTER TABLE public.client_enquiries
DROP CONSTRAINT IF EXISTS client_enquiries_status_check;

ALTER TABLE public.client_enquiries
ADD CONSTRAINT client_enquiries_status_check
CHECK (
    status IN (
        'New',
        'Contacted',
        'In Progress',
        'Completed'
    )
);


-- 4. Automatically update updated_at

CREATE OR REPLACE FUNCTION public.set_client_enquiries_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_client_enquiries_updated_at
ON public.client_enquiries;

CREATE TRIGGER trg_client_enquiries_updated_at
BEFORE UPDATE ON public.client_enquiries
FOR EACH ROW
EXECUTE FUNCTION public.set_client_enquiries_updated_at();


-- 5. Create dedicated admin users table

CREATE TABLE IF NOT EXISTS public.admin_users (
    user_id UUID PRIMARY KEY
        REFERENCES auth.users(id) ON DELETE CASCADE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.admin_users FROM anon, authenticated;


-- 6. Create secure admin verification function

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.admin_users
        WHERE user_id = auth.uid()
    );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.is_admin()
TO authenticated;


-- 7. Enable RLS on enquiries

ALTER TABLE public.client_enquiries
ENABLE ROW LEVEL SECURITY;


-- 8. Remove previous enquiry policies

DO $$
DECLARE
    policy_record RECORD;
BEGIN
    FOR policy_record IN
        SELECT policyname
        FROM pg_policies
        WHERE schemaname = 'public'
          AND tablename = 'client_enquiries'
    LOOP
        EXECUTE format(
            'DROP POLICY IF EXISTS %I ON public.client_enquiries',
            policy_record.policyname
        );
    END LOOP;
END;
$$;


-- 9. Configure database privileges

REVOKE ALL ON public.client_enquiries
FROM anon, authenticated;

GRANT INSERT ON public.client_enquiries
TO anon, authenticated;

GRANT SELECT, UPDATE, DELETE
ON public.client_enquiries
TO authenticated;


-- 10. Public enquiry submission policy

CREATE POLICY public_insert_client_enquiries
ON public.client_enquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (
    char_length(TRIM(full_name)) >= 2

    AND email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'

    AND char_length(TRIM(project_type)) >= 1

    AND char_length(TRIM(description)) >= 15

    AND status = 'New'
);


-- 11. Admin SELECT policy

CREATE POLICY admin_select_client_enquiries
ON public.client_enquiries
FOR SELECT
TO authenticated
USING (
    public.is_admin()
);


-- 12. Admin UPDATE policy

CREATE POLICY admin_update_client_enquiries
ON public.client_enquiries
FOR UPDATE
TO authenticated
USING (
    public.is_admin()
)
WITH CHECK (
    public.is_admin()
);


-- 13. Admin DELETE policy

CREATE POLICY admin_delete_client_enquiries
ON public.client_enquiries
FOR DELETE
TO authenticated
USING (
    public.is_admin()
);


-- 14. Register designated administrator

INSERT INTO public.admin_users (user_id)
VALUES (
    '08721998-f926-4bbc-8449-5370b1b8c4c7'::UUID
)
ON CONFLICT (user_id) DO NOTHING;


-- ============================================================
-- MIGRATION COMPLETE
-- ============================================================


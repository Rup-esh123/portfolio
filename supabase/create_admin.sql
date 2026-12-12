-- ==============================================================================
-- ADMIN USER PROVISIONING SCRIPT
-- ==============================================================================
-- Run this in your Supabase SQL Editor AFTER the user registers or is invited
-- via Supabase Dashboard -> Authentication -> Users.
--
-- 1. In Supabase Dashboard -> Authentication -> Users, click "Add User" -> "Create User"
--    Enter the Admin Email and a secure password.
-- 2. Once created, copy the user's UUID from the dashboard, OR use their email below:

INSERT INTO public.admin_users (id, email, role)
SELECT id, email, 'admin'
FROM auth.users
WHERE email = 'YOUR_ADMIN_EMAIL@example.com'
ON CONFLICT (id) DO UPDATE SET role = 'admin';

-- Verify admin user was successfully granted CMS permissions:
SELECT * FROM public.admin_users;


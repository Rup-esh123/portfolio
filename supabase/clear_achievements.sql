-- ==============================================================================
-- CLEAR ALL SEEDED ACHIEVEMENTS
-- Run this in Supabase Dashboard -> SQL Editor
-- This deletes the 4 demo achievements that were auto-seeded.
-- The Achievements admin page will still work to add new ones.
-- ==============================================================================

DELETE FROM public.achievements;

-- Verify they are gone:
SELECT COUNT(*) AS remaining_achievements FROM public.achievements;


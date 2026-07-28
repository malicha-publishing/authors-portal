'use client';

import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/database/generated';

export function createBrowserClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export async function getSession() {
  const supabase = createBrowserClient();
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

export async function getUser() {
  const supabase = createBrowserClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export function onAuthStateChange(callback: (session: Awaited<ReturnType<typeof getSession>>) => void) {
  const supabase = createBrowserClient();
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
}

export async function signIn(email: string, password: string) {
  const supabase = createBrowserClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { data, error };
}

export async function signUp(email: string, password: string, options?: { fullName?: string }) {
  const supabase = createBrowserClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: options?.fullName,
      },
    },
  });
  return { data, error };
}

export async function signOut() {
  const supabase = createBrowserClient();
  const { error } = await supabase.auth.signOut();
  return { error };
}

export async function resetPassword(email: string) {
  const supabase = createBrowserClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/reset-password`,
  });
  return { error };
}

export async function updatePassword(password: string) {
  const supabase = createBrowserClient();
  const { data, error } = await supabase.auth.updateUser({ password });
  return { data, error };
}

export async function updateProfile(updates: { fullName?: string; avatarUrl?: string }) {
  const supabase = createBrowserClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return { error: new Error('Not authenticated') };
  
  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      id: user.id,
      full_name: updates.fullName,
      avatar_url: updates.avatarUrl,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();
  
  return { data, error };
}

export async function uploadAvatar(file: File) {
  const supabase = createBrowserClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return { error: new Error('Not authenticated') };
  
  const fileExt = file.name.split('.').pop();
  const fileName = `${user.id}/avatar.${fileExt}`;
  
  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(fileName, file, { upsert: true });
  
  if (uploadError) return { error: uploadError };
  
  const { data: { publicUrl } } = supabase.storage
    .from('avatars')
    .getPublicUrl(fileName);
  
  return updateProfile({ avatarUrl: publicUrl });
}
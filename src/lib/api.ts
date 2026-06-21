import { supabase } from './supabase';

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  published: boolean;
  author_email: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminEntry {
  email: string;
  name: string;
  created_at: string;
}

export interface Metrics {
  total: number;
  today: number;
  last7: number;
  last30: number;
  post_count: number;
  published_count: number;
  by_path: { path: string; views: number }[];
  daily: { day: string; views: number }[];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

// ---------- Acessos ----------
export async function recordPageView(path: string): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('page_views').insert({ path });
  } catch {
    /* silencioso: não atrapalha a navegação */
  }
}

export async function getMetrics(): Promise<Metrics | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.rpc('get_metrics');
  if (error) throw error;
  return data as Metrics;
}

// ---------- Upload de arquivos (Supabase Storage) ----------
export type MediaFolder = 'covers' | 'content' | 'docs';

export async function uploadToStorage(file: File, folder: MediaFolder): Promise<string> {
  if (!supabase) throw new Error('Supabase não configurado.');
  const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;
  const { error } = await supabase.storage
    .from('media')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('media').getPublicUrl(path);
  return data.publicUrl;
}

// ---------- Posts (público) ----------
export async function listPublishedPosts(limit?: number): Promise<Post[]> {
  if (!supabase) return [];
  let query = supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false });
  if (limit) query = query.limit(limit);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  return (data as Post) ?? null;
}

// ---------- Posts (admin) ----------
export async function listAllPosts(): Promise<Post[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPostById(id: string): Promise<Post | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return (data as Post) ?? null;
}

export interface PostInput {
  title: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  published: boolean;
}

export async function createPost(input: PostInput, authorEmail?: string): Promise<Post> {
  if (!supabase) throw new Error('Supabase não configurado.');
  const slug = `${slugify(input.title)}-${Math.random().toString(36).slice(2, 6)}`;
  const { data, error } = await supabase
    .from('posts')
    .insert({ ...input, slug, author_email: authorEmail ?? null })
    .select()
    .single();
  if (error) throw error;
  return data as Post;
}

export async function updatePost(id: string, input: PostInput): Promise<Post> {
  if (!supabase) throw new Error('Supabase não configurado.');
  const { data, error } = await supabase
    .from('posts')
    .update({ ...input, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data as Post;
}

export async function deletePost(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase não configurado.');
  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) throw error;
}

// ---------- Administradores ----------
export async function listAdmins(): Promise<AdminEntry[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('admins')
    .select('*')
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data ?? []) as AdminEntry[];
}

export async function addAdmin(email: string, name: string): Promise<void> {
  if (!supabase) throw new Error('Supabase não configurado.');
  const { error } = await supabase
    .from('admins')
    .insert({ email: email.trim().toLowerCase(), name: name.trim() });
  if (error) throw error;
}

export async function removeAdmin(email: string): Promise<void> {
  if (!supabase) throw new Error('Supabase não configurado.');
  const { error } = await supabase.from('admins').delete().eq('email', email);
  if (error) throw error;
}

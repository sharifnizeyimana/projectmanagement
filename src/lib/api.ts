import type { Project } from "./types";
import type { User } from "./auth";
import { isSupabaseConfigured, supabase } from "./supabase";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const BACKEND = import.meta.env.VITE_BACKEND ?? "json";
const useSupabase = BACKEND === "supabase" && isSupabaseConfigured && supabase;
const supabaseClient = useSupabase ? supabase : null;

const getSupabaseUserId = async () => {
  if (!supabaseClient) return null;
  const { data } = await supabaseClient.auth.getUser();
  return data.user?.id ?? null;
};

const jsonHeaders = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

const fetchJson = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { ...jsonHeaders, ...(options?.headers ?? {}) },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
};

const makeId = () =>
  typeof globalThis.crypto?.randomUUID === "function"
    ? globalThis.crypto.randomUUID()
    : `id-${Math.random().toString(16).slice(2, 10)}`;

export const loginUser = async (email: string, _password: string): Promise<User | null> => {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return null;

  if (supabaseClient) {
    const password = _password || "demo-password";
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: normalized,
      password,
    });
    if (error) {
      const name = normalized.split("@")[0] || "User";
      const signUp = await supabaseClient.auth.signUp({
        email: normalized,
        password,
        options: { data: { name } },
      });
      if (signUp.error) return null;
      // Check if session exists - signup may require email confirmation
      if (!signUp.data.session) {
        console.warn("Account created but requires email confirmation");
        return null;
      }
      return { email: normalized, name };
    }
    const name = data.user?.user_metadata?.name || normalized.split("@")[0] || "User";
    return { email: normalized, name };
  }

  const users = await fetchJson<User[]>(`/users?email=${encodeURIComponent(normalized)}`);
  if (users[0]) return users[0];

  const name = normalized.split("@")[0] || "User";
  const next = { id: makeId(), email: normalized, name } as User & { id: string };
  await fetchJson("/users", { method: "POST", body: JSON.stringify(next) });
  return { email: next.email, name: next.name };
};

export const getProjects = async (): Promise<Project[]> => {
  if (supabaseClient) {
    const userId = await getSupabaseUserId();
    if (!userId) return [];
    const { data, error } = await supabaseClient
      .from("projects")
      .select("*")
      .eq("user_id", userId)
      .order("start", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Project[];
  }
  return fetchJson<Project[]>("/projects");
};

export const createProject = async (project: Project): Promise<Project> => {
  if (supabaseClient) {
    const userId = await getSupabaseUserId();
    if (!userId) throw new Error("No authenticated user.");
    const payload = { ...project, user_id: userId };
    const { data, error } = await supabaseClient.from("projects").insert(payload).select().single();
    if (error) throw error;
    return data as Project;
  }
  return fetchJson<Project>("/projects", { method: "POST", body: JSON.stringify(project) });
};

export const updateProject = async (project: Project): Promise<Project> => {
  if (supabaseClient) {
    const userId = await getSupabaseUserId();
    if (!userId) throw new Error("No authenticated user.");
    const payload = { ...project, user_id: userId };
    const { data, error } = await supabaseClient
      .from("projects")
      .update(payload)
      .eq("id", project.id)
      .eq("user_id", userId)
      .select()
      .single();
    if (error) throw error;
    return data as Project;
  }
  return fetchJson<Project>(`/projects/${project.id}`, {
    method: "PATCH",
    body: JSON.stringify(project),
  });
};

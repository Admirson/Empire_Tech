/* Supabase configuration and data access. This file never stores app data in browser storage. */
(function () {
  "use strict";

  const config = window.EMPIRE_CONFIG || {};
  const url = config.SUPABASE_URL || "";
  const anonKey = config.SUPABASE_ANON_KEY || "";
  const clientFactory = window.supabase && window.supabase.createClient;
  const configured = Boolean(url && anonKey && clientFactory);
  const client = configured ? clientFactory(url, anonKey, {
    auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true, storage: window.sessionStorage }
  }) : null;

  async function requireClient() {
    if (!client) {
      throw new Error("Supabase is not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in config.js.");
    }
    return client;
  }

  async function currentUser() {
    const db = await requireClient();
    const { data: sessionData, error: sessionError } = await db.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session) return null;
    const { data, error } = await db.auth.getUser();
    if (error) throw error;
    return data.user;
  }

  async function signUp({ email, password, fullName }) {
    const db = await requireClient();
    const { data, error } = await db.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    });
    if (error) throw error;
    if (data.user && data.session) await getProfile(data.user);
    return data;
  }

  async function signIn({ email, password }) {
    const db = await requireClient();
    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    const db = await requireClient();
    const { error } = await db.auth.signOut();
    if (error) throw error;
  }

  async function resetPassword(email) {
    const db = await requireClient();
    const { error } = await db.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + window.location.pathname
    });
    if (error) throw error;
  }

  async function getProfile(user) {
    const db = await requireClient();
    const { data, error } = await db.from("profiles").select("id, full_name, email, avatar_url, created_at").eq("id", user.id).maybeSingle();
    if (error) throw error;
    if (data) return data;
    const { data: created, error: createError } = await db.from("profiles").insert({
      id: user.id,
      full_name: user.user_metadata?.full_name || "",
      email: user.email
    }).select("id, full_name, email, avatar_url, created_at").single();
    if (createError) throw createError;
    return created;
  }

  async function saveProfile(user, fullName) {
    const db = await requireClient();
    const { data, error } = await db.from("profiles").update({ full_name: fullName })
      .eq("id", user.id).select("id, full_name, email, avatar_url, created_at").single();
    if (error) throw error;
    return data;
  }

  async function getRequests(userId) {
    const db = await requireClient();
    const { data, error } = await db.from("service_requests")
      .select("id, full_name, service_type, project_description, status, created_at, deadline")
      .eq("user_id", userId).order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function createRequest(userId, values) {
    const db = await requireClient();
    const { data, error } = await db.from("service_requests").insert({ ...values, user_id: userId }).select().single();
    if (error) throw error;
    return data;
  }

  async function updateRequest(userId, requestId, values) {
    const db = await requireClient();
    const { data, error } = await db.from("service_requests").update(values)
      .eq("id", requestId).eq("user_id", userId)
      .select("id, status, project_description").single();
    if (error) throw error;
    return data;
  }

  async function listTasks(userId) {
    const db = await requireClient();
    const { data, error } = await db.from("tasks")
      .select("id, user_id, title, description, is_completed, created_at")
      .eq("user_id", userId).order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function createTask(userId, values) {
    const db = await requireClient();
    const { data, error } = await db.from("tasks").insert({ ...values, user_id: userId })
      .select("id, user_id, title, description, is_completed, created_at").single();
    if (error) throw error;
    return data;
  }

  async function updateTask(userId, taskId, values) {
    const db = await requireClient();
    const { data, error } = await db.from("tasks").update(values)
      .eq("id", taskId).eq("user_id", userId)
      .select("id, user_id, title, description, is_completed, created_at").single();
    if (error) throw error;
    return data;
  }

  async function deleteTask(userId, taskId) {
    const db = await requireClient();
    const { error } = await db.from("tasks").delete().eq("id", taskId).eq("user_id", userId);
    if (error) throw error;
  }

  async function listNotifications(userId) {
    const db = await requireClient();
    const { data, error } = await db.from("notifications")
      .select("id, title, message, is_read, created_at")
      .eq("user_id", userId).order("created_at", { ascending: false }).limit(10);
    if (error) throw error;
    return data || [];
  }

  async function subscribeNewsletter(email) {
    const db = await requireClient();
    const { error } = await db.from("newsletter_subscribers").insert({ email: email.trim().toLowerCase() });
    if (error && error.code === "23505") return { alreadySubscribed: true };
    if (error) throw error;
    return { alreadySubscribed: false };
  }

  function isAdmin(user) {
    return user?.app_metadata?.role === "admin";
  }

  async function getAdminDashboard() {
    const db = await requireClient();
    const [users, requests, projects, recentRequests] = await Promise.all([
      db.rpc("admin_user_count"),
      db.from("service_requests").select("id", { count: "exact", head: true }),
      db.from("projects").select("id", { count: "exact", head: true }),
      db.from("service_requests")
        .select("id, full_name, email, service_type, status, created_at")
        .order("created_at", { ascending: false }).limit(8)
    ]);
    for (const result of [users, requests, projects, recentRequests]) {
      if (result.error) throw result.error;
    }
    return {
      users: users.data,
      requests: requests.count || 0,
      projects: projects.count || 0,
      recentRequests: recentRequests.data || []
    };
  }

  async function updateAdminRequestStatus(requestId, status) {
    const db = await requireClient();
    const { data, error } = await db.from("service_requests").update({ status })
      .eq("id", requestId).select("id, status").single();
    if (error) throw error;
    return data;
  }

  async function subscribeAuth(callback) {
    const db = await requireClient();
    return db.auth.onAuthStateChange(callback);
  }

  window.EmpireSupabase = {
    configured, currentUser, signUp, signIn, signOut, resetPassword, getProfile, saveProfile,
    getRequests, createRequest, updateRequest, listTasks, createTask, updateTask, deleteTask,
    listNotifications, subscribeNewsletter, isAdmin, getAdminDashboard, updateAdminRequestStatus, subscribeAuth
  };
})();

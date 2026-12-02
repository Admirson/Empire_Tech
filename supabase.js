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

  async function listAssignedRequests(userId) {
    const db = await requireClient();
    const { data: assignments, error: assignmentError } = await db.from("request_assignments")
      .select("id, request_id, status, assigned_at, accepted_at")
      .eq("employee_id", userId)
      .in("status", ["assigned", "accepted"])
      .order("assigned_at", { ascending: false });
    if (assignmentError) throw assignmentError;
    if (!assignments?.length) return [];

    const requestIds = assignments.map((assignment) => assignment.request_id);
    const { data: requestRows, error: requestError } = await db.from("service_requests")
      .select("id, public_number, full_name, email, service_type, project_description, requirements, status, budget, requested_deadline, agreed_deadline, expected_completion_at, created_at, updated_at")
      .in("id", requestIds)
      .order("updated_at", { ascending: false });
    if (requestError) throw requestError;

    return assignments.map((assignment) => ({
      ...assignment,
      request: (requestRows || []).find((request) => request.id === assignment.request_id) || null
    })).filter((assignment) => assignment.request);
  }

  async function updateAssignment(userId, assignmentId, status) {
    const db = await requireClient();
    const { data, error } = await db.from("request_assignments")
      .update({ status })
      .eq("id", assignmentId)
      .eq("employee_id", userId)
      .select("id, request_id, status, assigned_at, accepted_at")
      .single();
    if (error) throw error;
    return data;
  }

  async function updateAssignedRequestStatus(userId, requestId, status) {
    const db = await requireClient();
    const { data, error } = await db.from("service_requests")
      .update({ status })
      .eq("id", requestId)
      .select("id, public_number, status, started_at, completed_at, updated_at")
      .single();
    if (error) throw error;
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
    const fields = "id, full_name, email, role, is_active, avatar_url, created_at, updated_at";
    const { data, error } = await db.from("profiles").select(fields).eq("id", user.id).maybeSingle();
    if (error) throw error;
    if (data) return data;
    const { data: created, error: createError } = await db.from("profiles").insert({
      id: user.id,
      full_name: user.user_metadata?.full_name || "",
      email: user.email
    }).select(fields).single();
    if (createError) throw createError;
    return created;
  }

  async function saveProfile(user, fullName) {
    const db = await requireClient();
    const { data, error } = await db
      .from("profiles")
      .update({ full_name: fullName })
      .eq("id", user.id)
      .select("id, full_name, email, role, is_active, avatar_url, created_at, updated_at")
      .single();
    if (error) throw error;
    return data;
  }

  async function getRequests(userId) {
    const db = await requireClient();
    const { data, error } = await db.from("service_requests")
      .select("id, public_number, full_name, service_type, project_description, status, created_at, updated_at, deadline, requested_deadline, agreed_deadline, expected_completion_at, completed_at")
      .eq("user_id", userId).order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function listRequestHistory(userId, requestId) {
    const db = await requireClient();
    const { data, error } = await db.from("request_status_history")
      .select("id, request_id, changed_by, previous_status, new_status, operation_description, created_at")
      .eq("request_id", requestId).order("created_at", { ascending: true });
    if (error) throw error;
    const ownsRequest = await db.from("service_requests").select("id").eq("id", requestId).eq("user_id", userId).maybeSingle();
    if (ownsRequest.error) throw ownsRequest.error;
    if (!ownsRequest.data) return [];
    return data || [];
  }

  async function listInvoices(userId) {
    const db = await requireClient();
    const { data, error } = await db.from("invoices")
      .select("id, invoice_number, request_id, total_amount, currency, issued_at, due_at, status")
      .eq("client_id", userId).order("issued_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function markNotificationRead(userId, notificationId) {
    const db = await requireClient();
    const { data, error } = await db.from("notifications")
      .update({ is_read: true, read_at: new Date().toISOString() })
      .eq("id", notificationId).eq("user_id", userId)
      .select("id, is_read, read_at").single();
    if (error) throw error;
    return data;
  }

  async function createRequest(userId, values) {
    const db = await requireClient();
    const payload = {
      user_id: userId,
      full_name: values.full_name,
      email: values.email,
      phone: values.phone || null,
      company: values.company || null,
      service_type: values.service_type,
      budget: values.budget === "" || values.budget == null ? null : Number(values.budget),
      project_description: values.project_description,
      requirements: values.requirements || null,
      deadline: values.deadline || values.requested_deadline || null,
      requested_deadline: values.requested_deadline || values.deadline || null
    };
    const { data, error } = await db.from("service_requests").insert(payload).select().single();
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
    const { data, error } = await db.from("tasks").insert({
      user_id: userId,
      title: String(values.title || "").trim(),
      description: values.description || null,
      is_completed: Boolean(values.is_completed)
    })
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

  async function listPublishedTestimonials() {
    const db = await requireClient();
    const { data, error } = await db.from("testimonials")
      .select("id, client_name, company_name, review, rating, created_at")
      .eq("is_published", true).eq("moderation_status", "published")
      .order("created_at", { ascending: false }).limit(12);
    if (error) throw error;
    return data || [];
  }

  function getRole(user) {
    const role = user?.app_metadata?.role;
    return ["client", "employee", "admin"].includes(role) ? role : "client";
  }

  function isAdmin(user) {
    return getRole(user) === "admin";
  }

  function isEmployee(user) {
    return getRole(user) === "employee";
  }

  function isClient(user) {
    return getRole(user) === "client";
  }

  async function getAdminDashboard() {
    const db = await requireClient();
    const [users, requests, projects, pending, active, completed, recentRequests, recentProjects, finance] = await Promise.all([
      db.rpc("admin_user_count"),
      db.from("service_requests").select("id", { count: "exact", head: true }),
      db.from("projects").select("id", { count: "exact", head: true }),
      db.from("service_requests").select("id", { count: "exact", head: true }).in("status", ["pending", "under_review", "awaiting_client"]),
      db.from("service_requests").select("id", { count: "exact", head: true }).in("status", ["approved", "in_progress", "on_hold"]),
      db.from("service_requests").select("id", { count: "exact", head: true }).eq("status", "completed"),
      db.from("service_requests")
        .select("id, full_name, email, service_type, status, created_at")
        .order("created_at", { ascending: false }).limit(8),
      db.from("projects").select("id, title, description, category, image_url, created_at")
        .order("created_at", { ascending: false }).limit(6),
      db.rpc("admin_finance_summary")
    ]);
    for (const result of [users, requests, projects, pending, active, completed, recentRequests, recentProjects, finance]) {
      if (result.error) throw result.error;
    }
    const financeSummary = Array.isArray(finance.data) ? (finance.data[0] || null) : finance.data;
    return {
      users: users.data,
      requests: requests.count || 0,
      projects: projects.count || 0,
      pending: pending.count || 0,
      active: active.count || 0,
      completed: completed.count || 0,
      recentRequests: recentRequests.data || [],
      recentProjects: recentProjects.data || [],
      finance: financeSummary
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
    getRequests, createRequest, updateRequest, listRequestHistory, listTasks, createTask, updateTask, deleteTask,
    listNotifications, listInvoices, markNotificationRead, listAssignedRequests, updateAssignment, updateAssignedRequestStatus,
    subscribeNewsletter, listPublishedTestimonials, getRole, isAdmin, isEmployee, isClient,
    getAdminDashboard, updateAdminRequestStatus, subscribeAuth
  };
})();

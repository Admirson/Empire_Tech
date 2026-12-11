(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  let currentUser = null;
  let profile = null;
  let tasks = [];
  let requests = [];
	let invoices = [];
	let employeeAssignments = [];
  let adminData = null;

  function initTheme() {
	let saved = "dark";
	try { saved = window.localStorage.getItem("empire-theme") || saved; } catch (error) { console.warn("Unable to read display preference.", error); }
	const toggle = $("#theme-toggle");
	const apply = (dark) => {
	  document.body.classList.toggle("dark-mode", dark);
	  if (toggle) toggle.querySelector(".theme-symbol").textContent = dark ? "☼" : "☾";
	};
	apply(saved === "dark");
	toggle?.addEventListener("click", () => {
	  const dark = !document.body.classList.contains("dark-mode");
	  apply(dark);
	  try { window.localStorage.setItem("empire-theme", dark ? "dark" : "light"); } catch (error) { console.warn("Unable to save display preference.", error); }
	});
  }

  function escapeHTML(value) {
	return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[character]));
  }

  function setStatus(message, isError = false) {
	const status = $("#portal-status") || $("#admin-status") || $("#employee-status");
	if (!status) return;
	status.hidden = !message;
	status.textContent = message || "";
	status.classList.toggle("error", isError);
  }

  function goHome() {
	window.location.replace("index.html");
  }

  function formatDate(value) {
	return new Intl.DateTimeFormat(document.documentElement.lang || "en", { dateStyle: "medium" }).format(new Date(value));
  }

  function renderProfile() {
	if (!profile || !$("#profile-form")) return;
	const fullName = profile.full_name || currentUser.user_metadata?.full_name || "";
	if ($("#portal-user-name")) $("#portal-user-name").textContent = fullName ? `, ${fullName.split(" ")[0]}` : `, ${currentUser.email || ""}`;
	const avatar = (fullName || currentUser.email || "E").trim().charAt(0).toUpperCase();
	["#profile-avatar", "#profile-avatar-large", "#topbar-avatar"].forEach((selector) => { if ($(selector)) $(selector).textContent = avatar; });
	if ($("#sidebar-user-name")) $("#sidebar-user-name").textContent = fullName || "Cliente";
	if ($("#sidebar-user-email")) $("#sidebar-user-email").textContent = currentUser.email || "";
	if ($("#profile-name-heading")) $("#profile-name-heading").textContent = fullName || "O seu perfil";
	if ($("#profile-email-heading")) $("#profile-email-heading").textContent = currentUser.email || "";
	$("#profile-form").elements.full_name.value = fullName;
	$("#profile-form").elements.email.value = currentUser.email || "";
  }

  function renderRequests() {
	const list = $("#client-requests");
	const projectList = $("#project-list");
	const dashboardList = $("#dashboard-project-list");
	const setOverview = (selector, value) => { const element = $(selector); if (element) element.textContent = value; };
	if ($("#request-count")) $("#request-count").textContent = requests.length;
	setOverview("#overview-request-count", requests.length);
	setOverview("#overview-pending-count", requests.filter((request) => ["pending", "under_review", "awaiting_client"].includes(request.status)).length);
	setOverview("#overview-active-count", requests.filter((request) => ["approved", "in_progress", "on_hold"].includes(request.status)).length);
	setOverview("#overview-completed-count", requests.filter((request) => request.status === "completed").length);
	const pendingValue = requests.reduce((total, request) => total + Number(request.approved_budget || request.budget || 0), 0);
	setOverview("#overview-pending-value", pendingValue ? new Intl.NumberFormat(document.documentElement.lang || "en", { style: "currency", currency: "EUR" }).format(pendingValue) : "—");
	const empty = `<div class="empty-workspace">Ainda não existem pedidos associados à sua conta.</div>`;
	if (!requests.length) {
	  if (list) list.innerHTML = `<p class="empty-workspace">Ainda não existem pedidos.</p>`;
	  if (projectList) projectList.innerHTML = empty;
	  if (dashboardList) dashboardList.innerHTML = empty;
	  window.dispatchEvent(new CustomEvent("workspace:requests", { detail: requests }));
	  return;
	}
	if (list) list.innerHTML = requests.map((request) => `<article class="request-entry" data-request-id="${escapeHTML(request.id)}"><div><h3>${escapeHTML(request.service_type)}</h3><p>${escapeHTML(request.project_description)}</p><time>${escapeHTML(formatDate(request.created_at))}</time></div><span class="status-pill ${escapeHTML(request.status)}">${escapeHTML(request.status)}</span><div class="task-actions"><button class="task-action request-view" type="button">Acompanhar</button><button class="task-action request-edit" type="button">Editar</button></div></article>`).join("");
	window.dispatchEvent(new CustomEvent("workspace:requests", { detail: requests }));
	if (projectList || dashboardList) window.dispatchEvent(new CustomEvent("workspace:requests", { detail: requests }));
	list?.querySelectorAll(".request-view").forEach((button) => button.addEventListener("click", async () => {
	  const request = requests.find((item) => String(item.id) === button.closest(".request-entry").dataset.requestId);
	  if (!request) return;
	  await renderRequestHistory(request);
	}));
	list?.querySelectorAll(".request-edit").forEach((button) => button.addEventListener("click", async () => {
	  const request = requests.find((item) => String(item.id) === button.closest(".request-entry").dataset.requestId);
	  const description = window.prompt("Update project description", request?.project_description || "");
	  if (!request || description === null || !description.trim()) return;
	  button.disabled = true;
	  try {
		await window.EmpireSupabase.updateRequest(currentUser.id, request.id, { project_description: description.trim() });
		requests = await window.EmpireSupabase.getRequests(currentUser.id);
		renderRequests();
	  } catch (error) { setStatus(error.message, true); button.disabled = false; }
	}));
  }

  async function renderRequestHistory(request) {
	const timeline = $("#request-timeline");
	if (!timeline) return;
	$("#tracking-title").textContent = request.public_number || `Request #${request.id}`;
	timeline.innerHTML = "<p class=\"empty-panel\">Loading request history...</p>";
	try {
	  const history = await window.EmpireSupabase.listRequestHistory(currentUser.id, request.id);
	  timeline.innerHTML = history.length ? history.map((entry) => `<div class="timeline-entry"><b>${escapeHTML(entry.new_status)}</b><small>${escapeHTML(entry.operation_description || "Status updated")} · ${escapeHTML(formatDate(entry.created_at))}</small></div>`).join("") : `<div class="timeline-entry"><b>${escapeHTML(request.status)}</b><small>Request submitted · ${escapeHTML(formatDate(request.created_at))}</small></div>`;
	  $("#portal-tracking")?.scrollIntoView({ behavior: "smooth", block: "start" });
	} catch (error) {
	  timeline.innerHTML = `<p class="empty-panel">${escapeHTML(error.message || "Unable to load request history.")}</p>`;
	}
  }

  function renderInvoices() {
	const list = $("#invoice-list");
	if (!list) return;
	list.innerHTML = invoices.length ? invoices.map((invoice) => `<article class="invoice-entry"><div><b>${escapeHTML(invoice.invoice_number)}</b><small>${escapeHTML(invoice.status)} · vencimento ${escapeHTML(formatDate(invoice.due_at))}</small></div><strong>${escapeHTML(new Intl.NumberFormat(document.documentElement.lang || "pt-PT", { style: "currency", currency: invoice.currency || "EUR" }).format(invoice.total_amount))}</strong></article>`).join("") : "<p class=\"empty-workspace\">Não existem faturas disponíveis.</p>";
  }

  function renderTasks() {
	const list = $("#task-list");
	if (!list) return;
	if ($("#task-count")) $("#task-count").textContent = tasks.length;
	const query = ($("#task-search").value || "").trim().toLowerCase();
	const filter = $("#task-filter").value;
	const visible = tasks.filter((task) => (filter === "all" || (filter === "done" ? task.is_completed : !task.is_completed)) && `${task.title} ${task.description || ""}`.toLowerCase().includes(query));
	list.innerHTML = visible.length ? visible.map((task) => `<article class="task-item ${task.is_completed ? "is-done" : ""}" data-task-id="${escapeHTML(task.id)}"><input class="task-check" type="checkbox" ${task.is_completed ? "checked" : ""}><div class="task-copy"><b>${escapeHTML(task.title)}</b>${task.description ? `<small>${escapeHTML(task.description)}</small>` : ""}</div><div class="task-actions"><button type="button" class="task-edit">Edit</button><button type="button" class="task-delete">Delete</button></div></article>`).join("") : "<p class=\"empty-panel\">No tasks found.</p>";
	window.dispatchEvent(new CustomEvent("workspace:tasks", { detail: tasks }));
	list.querySelectorAll(".task-item").forEach((row) => {
	  const task = tasks.find((item) => String(item.id) === row.dataset.taskId);
	  $(".task-check", row).addEventListener("change", async (event) => { try { await window.EmpireSupabase.updateTask(currentUser.id, task.id, { is_completed: event.target.checked }); tasks = await window.EmpireSupabase.listTasks(currentUser.id); renderTasks(); } catch (error) { setStatus(error.message, true); } });
	  $(".task-edit", row).addEventListener("click", async () => { const title = window.prompt("Task title", task.title); if (!title?.trim()) return; try { await window.EmpireSupabase.updateTask(currentUser.id, task.id, { title: title.trim() }); tasks = await window.EmpireSupabase.listTasks(currentUser.id); renderTasks(); } catch (error) { setStatus(error.message, true); } });
	  $(".task-delete", row).addEventListener("click", async () => { if (!window.confirm("Delete this task?")) return; try { await window.EmpireSupabase.deleteTask(currentUser.id, task.id); tasks = await window.EmpireSupabase.listTasks(currentUser.id); renderTasks(); } catch (error) { setStatus(error.message, true); } });
	});
	window.dispatchEvent(new CustomEvent("workspace:tasks", { detail: tasks }));
  }

  function renderNotifications(items = []) {
	const list = $("#notifications-list");
	if (!list) return;
	const unread = items.filter((item) => !item.is_read).length;
	if ($("#overview-unread-count")) $("#overview-unread-count").textContent = unread;
	if ($("#sidebar-notification-count")) { $("#sidebar-notification-count").textContent = unread; $("#sidebar-notification-count").hidden = unread === 0; }
	if ($("#topbar-notification-dot")) $("#topbar-notification-dot").hidden = unread === 0;
	list.innerHTML = items.length ? items.map((item) => `<article class="notification-item ${item.is_read ? "is-read" : ""}" data-notification-id="${escapeHTML(item.id)}"><b>${escapeHTML(item.title)}</b><p>${escapeHTML(item.message)}</p>${item.is_read ? "" : `<button type="button" class="notification-read">Mark as read</button>`}</article>`).join("") : "<p class=\"empty-panel\">No new notifications.</p>";
	list.querySelectorAll(".notification-read").forEach((button) => button.addEventListener("click", async () => {
	  const item = button.closest(".notification-item");
	  button.disabled = true;
	  try {
		await window.EmpireSupabase.markNotificationRead(currentUser.id, item.dataset.notificationId);
		renderNotifications(items.map((notification) => String(notification.id) === item.dataset.notificationId ? { ...notification, is_read: true } : notification));
	  } catch (error) { button.disabled = false; setStatus(error.message, true); }
	}));
  }

  async function loadPortal() {
	profile = await window.EmpireSupabase.getProfile(currentUser);
	window.EmpireWorkspaceUser = currentUser;
	renderProfile();
	const requestForm = $("#portal-request-form");
	if (requestForm) {
	  requestForm.elements.full_name.value = profile.full_name || currentUser.user_metadata?.full_name || "";
	  requestForm.elements.email.value = currentUser.email || "";
	}
	const results = await Promise.allSettled([
	  window.EmpireSupabase.getRequests(currentUser.id),
	  window.EmpireSupabase.listTasks(currentUser.id),
	  window.EmpireSupabase.listInvoices(currentUser.id)
	]);
	requests = results[0].status === "fulfilled" ? results[0].value : [];
	tasks = results[1].status === "fulfilled" ? results[1].value : [];
	invoices = results[2].status === "fulfilled" ? results[2].value : [];
	if (results[1].status === "rejected") setStatus("Não foi possível carregar as tarefas. Verifique as permissões da tabela tasks.", true);
	renderRequests();
	renderTasks();
	renderInvoices();
	renderNotifications(await window.EmpireSupabase.listNotifications(currentUser.id));
	if (window.EmpireSupabase.isAdmin(currentUser)) $("#admin-link").hidden = false;
  }

  function renderAdmin() {
	if (!adminData) return;
	$("#admin-request-total").textContent = adminData.requests;
	$("#admin-user-total").textContent = adminData.users;
	$("#admin-project-total").textContent = adminData.projects;
	$("#admin-pending-total").textContent = adminData.pending;
	$("#admin-active-total").textContent = adminData.active;
	$("#admin-completed-total").textContent = adminData.completed;
	const finance = adminData.finance || {};
	const money = (value) => value === null || value === undefined ? "—" : new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" }).format(Number(value) || 0);
	$("#admin-revenue-total").textContent = money(finance.total_income || finance.revenue);
	$("#admin-pending-value").textContent = money(finance.total_outstanding || finance.pending_amount);
	$("#admin-income-total").textContent = money(finance.total_income || finance.revenue);
	$("#admin-expenses-total").textContent = money(finance.total_expenses);
	$("#admin-profit-total").textContent = money(finance.net_profit || finance.profit);
	$("#admin-received-total").textContent = money(finance.total_received);
	$("#admin-overdue-total").textContent = finance.overdue_invoices ?? "—";
	const statusOptions = ["pending", "under_review", "awaiting_client", "approved", "in_progress", "on_hold", "completed", "cancelled"];
	$("#admin-request-rows").innerHTML = adminData.recentRequests.length ? adminData.recentRequests.map((request) => `<tr><td>${escapeHTML(request.full_name || request.email)}</td><td>${escapeHTML(request.service_type)}</td><td><select class="admin-status-select" data-request-id="${escapeHTML(request.id)}">${statusOptions.map((status) => `<option value="${status}" ${request.status === status ? "selected" : ""}>${status.replaceAll("_", " ")}</option>`).join("")}</select></td><td>${escapeHTML(formatDate(request.created_at))}</td></tr>`).join("") : `<tr><td colspan="4"><p class="empty-panel">No requests available.</p></td></tr>`;
	const projectList = $("#admin-project-list");
	if (projectList) projectList.innerHTML = adminData.recentProjects.length ? adminData.recentProjects.map((project) => `<article class="admin-project-item"><span class="service-icon">◈</span><div><h3>${escapeHTML(project.title || project.category || "Untitled project")}</h3><p>${escapeHTML(project.description || "No description available.")}</p><small>${escapeHTML(formatDate(project.created_at))}</small></div></article>`).join("") : `<p class="empty-panel">No projects available.</p>`;
	$("#admin-dashboard").hidden = false;
	$("#admin-safety").hidden = true;
	$("#admin-request-rows").querySelectorAll(".admin-status-select").forEach((select) => select.addEventListener("change", async () => { try { await window.EmpireSupabase.updateAdminRequestStatus(select.dataset.requestId, select.value); adminData = await window.EmpireSupabase.getAdminDashboard(); renderAdmin(); } catch (error) { setStatus(error.message, true); } }));
  }

  async function loadAdmin() {
	if (!window.EmpireSupabase.isAdmin(currentUser)) return goHome();
	adminData = await window.EmpireSupabase.getAdminDashboard();
	renderAdmin();
  }

  async function loadEmployee() {
	if (!window.EmpireSupabase.isEmployee(currentUser)) return goHome();
	const employeeName = currentUser.user_metadata?.full_name || currentUser.email || "";
	$("#employee-name").textContent = employeeName;
	$("#employee-dashboard").hidden = false;
	employeeAssignments = await window.EmpireSupabase.listAssignedRequests(currentUser.id);
	renderEmployeeDashboard();
  }

  function renderEmployeeDashboard() {
	const list = $("#employee-request-list");
	if (!list) return;
	const active = employeeAssignments.filter((item) => ["approved", "in_progress", "on_hold"].includes(item.request.status)).length;
	const completed = employeeAssignments.filter((item) => item.request.status === "completed").length;
	const today = new Date().toISOString().slice(0, 10);
	const due = employeeAssignments.filter((item) => item.request.expected_completion_at && item.request.expected_completion_at < today && item.request.status !== "completed").length;
	$("#employee-assigned-total").textContent = employeeAssignments.length;
	$("#employee-active-total").textContent = active;
	$("#employee-completed-total").textContent = completed;
	$("#employee-due-total").textContent = due;
	if (!employeeAssignments.length) {
	  list.innerHTML = "<p class=\"empty-panel\">No active assignments found.</p>";
	  return;
	}
	list.innerHTML = employeeAssignments.map((assignment) => {
	  const request = assignment.request;
	  const canUpdate = assignment.status === "accepted";
	  const statusOptions = ["under_review", "awaiting_client", "approved", "in_progress", "on_hold", "completed"];
	  return `<article class="employee-request-entry" data-assignment-id="${escapeHTML(assignment.id)}" data-request-id="${escapeHTML(request.id)}"><div class="employee-request-copy"><span class="section-kicker">${escapeHTML(request.public_number || `REQUEST #${request.id}`)}</span><h3>${escapeHTML(request.service_type)}</h3><p>${escapeHTML(request.project_description)}</p><small>Client: ${escapeHTML(request.full_name || request.email)} · Deadline: ${escapeHTML(request.expected_completion_at || request.agreed_deadline || "Not defined")}</small></div><div class="employee-request-actions"><span class="status-pill ${escapeHTML(request.status)}">${escapeHTML(request.status)}</span>${assignment.status === "assigned" ? `<button type="button" class="button button-small button-primary assignment-accept">Accept</button><button type="button" class="button button-small button-outline assignment-decline">Decline</button>` : ""}${canUpdate ? `<label class="employee-status-label"><span class="sr-only">Update status</span><select class="employee-status-select"><option value="${escapeHTML(request.status)}" selected>${escapeHTML(request.status)}</option>${statusOptions.filter((status) => status !== request.status).map((status) => `<option value="${status}">${status}</option>`).join("")}</select></label>` : ""}</div></article>`;
	}).join("");

	list.querySelectorAll(".assignment-accept").forEach((button) => button.addEventListener("click", () => handleAssignmentAction(button, "accepted")));
	list.querySelectorAll(".assignment-decline").forEach((button) => button.addEventListener("click", () => handleAssignmentAction(button, "declined")));
	list.querySelectorAll(".employee-status-select").forEach((select) => select.addEventListener("change", async () => {
	  const row = select.closest(".employee-request-entry");
	  select.disabled = true;
	  try {
		await window.EmpireSupabase.updateAssignedRequestStatus(currentUser.id, row.dataset.requestId, select.value);
		employeeAssignments = await window.EmpireSupabase.listAssignedRequests(currentUser.id);
		renderEmployeeDashboard();
	  } catch (error) { select.disabled = false; setStatus(error.message, true); }
	}));
  }

  async function handleAssignmentAction(button, status) {
	const row = button.closest(".employee-request-entry");
	const assignmentId = row.dataset.assignmentId;
	button.disabled = true;
	try {
	  await window.EmpireSupabase.updateAssignment(currentUser.id, assignmentId, status);
	  employeeAssignments = await window.EmpireSupabase.listAssignedRequests(currentUser.id);
	  renderEmployeeDashboard();
	} catch (error) { button.disabled = false; setStatus(error.message, true); }
  }

  function bindPortal() {
	$("#task-search")?.addEventListener("input", renderTasks);
	$("#task-filter")?.addEventListener("change", renderTasks);
	$("#profile-form")?.addEventListener("submit", async (event) => { event.preventDefault(); try { profile = await window.EmpireSupabase.saveProfile(currentUser, event.currentTarget.elements.full_name.value.trim()); renderProfile(); $("#profile-status").textContent = "Profile saved."; } catch (error) { $("#profile-status").textContent = error.message; } });
	$("#task-form")?.addEventListener("submit", async (event) => { event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget).entries()); try { await window.EmpireSupabase.createTask(currentUser.id, { title: values.title.trim(), description: values.description.trim() || null }); event.currentTarget.reset(); tasks = await window.EmpireSupabase.listTasks(currentUser.id); renderTasks(); } catch (error) { setStatus(error.message, true); } });
	$("#portal-request-form")?.addEventListener("submit", async (event) => {
	  event.preventDefault();
	  const form = event.currentTarget;
	  if (!form.reportValidity()) return;
	  const values = Object.fromEntries(new FormData(form).entries());
	  const submit = form.querySelector("button[type=submit]");
	  if (submit) submit.disabled = true;
	  try {
		const fullName = (values.full_name || profile?.full_name || currentUser.user_metadata?.full_name || "").trim();
		const email = currentUser.email || "";
		await window.EmpireSupabase.createRequest(currentUser.id, {
		  full_name: fullName, email, phone: values.phone?.trim() || null,
		  company: values.company?.trim() || null, service_type: values.service_type,
		  budget: values.budget ? Number(values.budget) : null, project_description: values.project_description.trim(),
		  requirements: values.requirements?.trim() || null, requested_deadline: values.requested_deadline || null,
		  deadline: values.requested_deadline || null
		});
		form.reset();
		form.elements.full_name.value = profile?.full_name || currentUser.user_metadata?.full_name || "";
		setStatus("Pedido enviado com sucesso.");
		requests = await window.EmpireSupabase.getRequests(currentUser.id);
		renderRequests();
	  } catch (error) { setStatus(error.message, true); }
	  finally { if (submit) submit.disabled = false; }
	});
  }

  async function start() {
	if (!window.EmpireSupabase?.configured) return goHome();
	try {
	  currentUser = await window.EmpireSupabase.currentUser();
	  if (!currentUser) return goHome();
		$("#sign-out-button")?.addEventListener("click", async () => { await window.EmpireSupabase.signOut(); goHome(); });
	  const path = location.pathname.toLowerCase();
	  if (path.endsWith("admin.html")) {
		if (!window.EmpireSupabase.isAdmin(currentUser)) return window.EmpireAuth.redirectFor(currentUser);
		await loadAdmin();
	  } else if (path.endsWith("employee.html")) {
		if (!window.EmpireSupabase.isEmployee(currentUser)) return window.EmpireAuth.redirectFor(currentUser);
		await loadEmployee();
	  } else {
		if (!window.EmpireSupabase.isClient(currentUser)) return window.EmpireAuth.redirectFor(currentUser);
		bindPortal();
		await loadPortal();
	  }
	} catch (error) { console.error(error); setStatus(error.message || "Unable to load this page.", true); }
  }

  document.addEventListener("DOMContentLoaded", start);
  document.addEventListener("DOMContentLoaded", initTheme);
}());

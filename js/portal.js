(function () {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const titles = { dashboard: "Dashboard", projects: "Projetos", requests: "Pedidos", tasks: "Tarefas", messages: "Mensagens", documents: "Documentos", invoices: "Faturas", reports: "Relatórios", notifications: "Notificações", settings: "Configurações", profile: "Perfil" };
  let view = "dashboard";
  let wizardStep = 1;
  let taskState = [];
  let projectState = [];

  function save(key, value) { try { localStorage.setItem(key, value); } catch (error) { console.warn("Workspace preference unavailable.", error); } }
  function read(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch (error) { return fallback; } }
  function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[character])); }
  function setView(nextView) {
	if (!titles[nextView]) return;
	view = nextView;
	$$("[data-view-panel]").forEach((panel) => panel.classList.toggle("active", panel.dataset.viewPanel === view));
	$$(".workspace-nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === view));
	const title = $("#workspace-page-title");
	if (title) title.textContent = titles[view];
	$("#workspace-sidebar")?.classList.remove("open");
	history.replaceState(null, "", `#${view}`);
  }
  function initNavigation() {
	$$('[data-view]').forEach((item) => item.addEventListener("click", () => setView(item.dataset.view)));
	$("#mobile-menu")?.addEventListener("click", () => $("#workspace-sidebar")?.classList.add("open"));
	$("#sidebar-close")?.addEventListener("click", () => $("#workspace-sidebar")?.classList.remove("open"));
	$("#workspace-content")?.addEventListener("click", (event) => { if (event.target === event.currentTarget) $("#workspace-sidebar")?.classList.remove("open"); });
	const initial = location.hash.slice(1);
	if (titles[initial]) setView(initial);
  }
  function applyTheme() {
	const dark = read("empire-theme", "dark") === "dark";
	document.body.classList.toggle("light-workspace", !dark);
	$$(".theme-symbol").forEach((element) => { element.textContent = dark ? "☼" : "☾"; });
  }
  function initTheme() {
	applyTheme();
	$$(".theme-toggle").forEach((button) => button.addEventListener("click", () => { const dark = !document.body.classList.contains("light-workspace"); save("empire-theme", dark ? "dark" : "light"); applyTheme(); }));
  }
  function initSearch() {
	$("#workspace-search")?.addEventListener("keydown", (event) => { if (event.key === "Enter") { const query = event.currentTarget.value.trim().toLowerCase(); if (query.includes("tarefa")) setView("tasks"); else if (query.includes("fatura")) setView("invoices"); else if (query.includes("mens")) setView("messages"); else if (query.includes("pedido")) setView("requests"); else setView("projects"); } });
	document.addEventListener("keydown", (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("#workspace-search")?.focus(); } });
  }
  function initQuickActions() {
	["#new-request-button", "#requests-new-button", "#quick-request"].forEach((selector) => $(selector)?.addEventListener("click", () => setView("requests")));
	["#new-project-button", "#projects-new-button", "#task-new-button"].forEach((selector) => $(selector)?.addEventListener("click", () => setView(selector.includes("task") ? "tasks" : "requests")));
	$("#dashboard-refresh")?.addEventListener("click", () => window.location.reload());
  }
  function renderProjects(requests) {
	projectState = requests || [];
	const rows = projectState.map((request) => {
	  const status = request.status || "pending";
	  const progress = status === "completed" ? 100 : ["approved", "in_progress", "on_hold"].includes(status) ? 58 : status === "under_review" ? 28 : 12;
	  const statusClass = status === "completed" ? "completed" : ["approved", "in_progress", "on_hold"].includes(status) ? "active" : "";
	  return `<div class="project-row" data-project-id="${escapeHTML(request.id)}"><div><b>${escapeHTML(request.service_type || "Projeto")}</b><small>${escapeHTML(request.public_number || `REQ-${request.id}`)}</small></div><span>${escapeHTML(request.service_type || "—")}</span><div class="project-progress"><div class="progress-track"><i style="width:${progress}%"></i></div><small>${progress}%</small></div><span class="status-badge ${statusClass}">${escapeHTML(status.replaceAll("_", " "))}</span><span>${escapeHTML(request.expected_completion_at || request.agreed_deadline || "—")}</span><button class="task-action project-track" type="button">Abrir</button></div>`;
	}).join("");
	const content = rows ? `<div class="project-row header"><span>Projeto</span><span>Serviço</span><span>Progresso</span><span>Estado</span><span>Prazo</span><span>Ação</span></div>${rows}` : `<div class="empty-workspace">Ainda não existem projetos associados aos seus pedidos.</div>`;
	["#project-list", "#dashboard-project-list"].forEach((selector) => { const element = $(selector); if (element) element.innerHTML = content; });
	$$(".project-track").forEach((button) => button.addEventListener("click", () => { const request = projectState.find((item) => String(item.id) === button.closest(".project-row").dataset.projectId); if (request) { setView("projects"); window.dispatchEvent(new CustomEvent("workspace:track-request", { detail: request })); } }));
  }
  function initWizard() {
	const form = $("#portal-request-form"); if (!form) return;
	const show = (step) => { wizardStep = step; $$("[data-wizard-panel]").forEach((panel) => panel.classList.toggle("active", Number(panel.dataset.wizardPanel) === step)); $$(".wizard-step").forEach((item, index) => item.classList.toggle("active", index < step)); $("#wizard-back").disabled = step === 1; $("#wizard-next").hidden = step === 4; $("#wizard-submit").hidden = step !== 4; if (step === 4) { const data = Object.fromEntries(new FormData(form).entries()); $("#wizard-summary").innerHTML = `<b>Serviço:</b> ${escapeHTML(data.service_type)}<br><b>Descrição:</b> ${escapeHTML(data.project_description)}<br><b>Orçamento:</b> ${escapeHTML(data.budget || "Não definido")}<br><b>Prazo:</b> ${escapeHTML(data.requested_deadline || "Não definido")}`; } };
	$("#wizard-next").addEventListener("click", () => { if (form.reportValidity() && wizardStep < 4) show(wizardStep + 1); });
	$("#wizard-back").addEventListener("click", () => show(Math.max(1, wizardStep - 1)));
	form.addEventListener("submit", () => { show(4); });
  }
  function renderTasks(tasks) {
	taskState = (tasks || []).map((task) => ({ ...task, boardStatus: task.is_completed ? "done" : (task.boardStatus || "todo") }));
	const groups = { todo: [], in_progress: [], review: [], done: [] };
	  taskState.forEach((task) => groups[Object.prototype.hasOwnProperty.call(groups, task.boardStatus) ? task.boardStatus : "todo"].push(task));
	Object.entries(groups).forEach(([status, items]) => { const list = $(`[data-drop-status="${status}"]`); const count = $(`#task-${status === "in_progress" ? "progress" : status}-count`); if (count) count.textContent = items.length; if (list) list.innerHTML = items.length ? items.map((task) => `<article class="task-card" draggable="true" data-task-id="${escapeHTML(task.id)}"><b>${escapeHTML(task.title)}</b><p>${escapeHTML(task.description || "Sem descrição")}</p><small>${task.is_completed ? "Concluída" : "Tarefa pessoal"}</small></article>`).join("") : `<div class="empty-workspace">Sem tarefas</div>`; });
	$$(".task-card").forEach((card) => card.addEventListener("dragstart", (event) => event.dataTransfer.setData("text/plain", card.dataset.taskId)));
	$$("[data-drop-status]").forEach((drop) => { drop.addEventListener("dragover", (event) => event.preventDefault()); drop.addEventListener("drop", async (event) => { event.preventDefault(); const task = taskState.find((item) => String(item.id) === event.dataTransfer.getData("text/plain")); if (!task) return; task.boardStatus = drop.dataset.dropStatus; if (task.boardStatus === "done") task.is_completed = true; try { await window.EmpireSupabase.updateTask(window.EmpireWorkspaceUser?.id, task.id, { is_completed: task.is_completed }); renderTasks(taskState); } catch (error) { console.warn("Task status could not be saved.", error); } }); });
  }
  function initWorkspace() { initNavigation(); initTheme(); initSearch(); initQuickActions(); initWizard(); window.addEventListener("workspace:requests", (event) => { renderProjects(event.detail || []); }); window.addEventListener("workspace:tasks", (event) => renderTasks(event.detail || [])); window.addEventListener("workspace:track-request", (event) => { $("#tracking-title").textContent = event.detail.public_number || `Request #${event.detail.id}`; }); }
  document.addEventListener("DOMContentLoaded", initWorkspace);
})();

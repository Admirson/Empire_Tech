/* Shared authentication role and route helpers. Authorization remains enforced by Supabase RLS. */
(function () {
  "use strict";

  const roles = new Set(["client", "employee", "admin"]);

  function getRole(user) {
	const role = user?.app_metadata?.role;
	return roles.has(role) ? role : "client";
  }

  function destinationFor(user) {
	return {
	  client: "portal.html",
	  employee: "employee.html",
	  admin: "admin.html"
	}[getRole(user)];
  }

  function redirectFor(user) {
	const destination = destinationFor(user);
	if (!destination) return false;
	if (!window.location.pathname.toLowerCase().endsWith(destination)) {
	  window.location.replace(destination);
	  return true;
	}
	return false;
  }

  window.EmpireAuth = { getRole, destinationFor, redirectFor };
}());

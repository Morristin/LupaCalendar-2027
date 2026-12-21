function register_route(route) {
  // Dialog must have the same id as route name.
  const dialog = document.querySelector(`#${route}`);

  // Update dialog statement depends on location.
  function update_dialog() {
    if (location.hash === `#/${route}` && !dialog.open) dialog.showModal();
    else if (location.hash !== `#/${route}` && dialog.open) dialog.close();
  }

  // Update current location depends on dialog statement.
  // history.replaceState is used to avoid refreshing website.
  function update_route() {
    if (!dialog.open && location.hash === `#/${route}`) history.replaceState(null, "", location.pathname + location.search);
    else if (dialog.open && location.hash !== `#/${route}`) history.replaceState(null, "", location.pathname + location.search + "#/settings");
  }

  // Register event listeners for dialog and window.
  dialog.addEventListener("close", update_route);
  window.addEventListener("hashchange", update_dialog);

  // Return update_dialog for first initialization of website.
  return update_dialog;
}

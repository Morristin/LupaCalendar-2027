function register_option(option, default_value = false) {
  const option_button = document.querySelector(`#${option}`);

  // If local storage does not exist, store default value to local storage.
  if (localStorage.getItem(`${option}`) === null) localStorage.setItem(`${option}`, default_value);

  // Initialize the button state with local storage.
  if (localStorage.getItem(`${option}`) === "true") option_button.classList.add("option_enabled");

  option_button.addEventListener("click", () => {
    option_button.classList.toggle("option_enabled");
    localStorage.setItem(`${option}`, option_button.classList.contains("option_enabled") ? "true" : "false");
  });
}

(function () {
  var root = document.documentElement;
  var button = document.querySelector(".theme-toggle");
  if (!button) {
    return;
  }

  button.hidden = false;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function currentTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") {
      return explicit;
    }
    return media && media.matches ? "dark" : "light";
  }

  function refreshLabel() {
    var dark = currentTheme() === "dark";
    var label = dark ? "切换到浅色模式" : "切换到深色模式";
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  button.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("sicun-theme", next);
    } catch (error) {}
    refreshLabel();
  });

  if (media && media.addEventListener) {
    media.addEventListener("change", refreshLabel);
  } else if (media && media.addListener) {
    media.addListener(refreshLabel);
  }
  refreshLabel();
})();

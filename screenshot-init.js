/* Pre-paint screenshot selection. Loaded as a blocking script immediately after
   the <picture> element, before the deferred script.js runs. When a saved theme
   differs from the operating system preference, it pins the matching <source>
   set so the first selected image is the correct one instead of loading the
   system-theme image and replacing it later. */
(function () {
  "use strict";
  var root = document.documentElement;
  var picture = document.querySelector("[data-screenshot-picture]");
  if (!picture) return;

  var saved = null;
  try { saved = localStorage.getItem("juke-site-theme"); } catch (error) {}
  var explicit = saved === "dark" || saved === "light";
  var theme = explicit ? saved : (root.dataset.theme === "dark" ? "dark" : "light");
  var wantDark = theme === "dark";

  picture.querySelectorAll("[data-screenshot-source]").forEach(function (source) {
    var isDark = source.getAttribute("data-screenshot-source").indexOf("dark") !== -1;
    if (explicit) {
      source.media = isDark === wantDark ? "all" : "not all";
    } else {
      source.media = isDark ? "(prefers-color-scheme: dark)" : "all";
    }
  });

  var image = picture.querySelector("[data-screenshot]");
  if (image) {
    image.dataset.activeTheme = theme + "|" + (explicit ? "explicit" : "system");
  }
})();

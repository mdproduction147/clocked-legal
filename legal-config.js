// The values both legal pages share.
window.CLOCKED_LEGAL = {
  operatorName: "MD Production",
  country: "Australia",
  contactEmail: "clockedscreentime@gmail.com",
  version: "2026-12-10",
  lastUpdated: "10 December 2026"
};

// Fills <span data-legal="key"> with the value above, and makes <a data-legal-mail> a mailto link.
// The pages carry the same text as a fallback, so they read correctly with JavaScript off.
document.addEventListener("DOMContentLoaded", function () {
  var config = window.CLOCKED_LEGAL;
  document.querySelectorAll("[data-legal]").forEach(function (element) {
    var value = config[element.getAttribute("data-legal")];
    if (value) { element.textContent = value; }
  });
  document.querySelectorAll("a[data-legal-mail]").forEach(function (link) {
    link.setAttribute("href", "mailto:" + config.contactEmail);
    link.textContent = config.contactEmail;
  });
});

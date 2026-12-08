/* components/whatsapp.js: points every [data-wa] button ("Book Free Call", etc.) at the number in core/config.js,
   and turns the floating WhatsApp icon into a chat popup with a close (×) button. Copy lives in core/config.js. */
(function () {
  "use strict";
  var C = window.RIVAH_CONFIG;

  function link(key) {
    var text = C.messages[key] || C.messages.chat;
    return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text);
  }

  RV.$$("[data-wa]").forEach(function (a) { a.href = link(a.getAttribute("data-wa")); });

  var fab = document.getElementById("wa");
  if (!fab) return;
  var P = C.popup;

  /* icon-only button: if the page still has the old "WhatsApp" text, swap it for the icon */
  if (!fab.querySelector("svg")) fab.innerHTML = '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.12.55 4.18 1.6 6L4 28l7.17-1.88a12 12 0 0 0 4.87 1.03C22.67 27.15 28 21.7 28 15.03 28 8.4 22.68 3 16.04 3Zm0 21.9c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-4.26 1.12 1.14-4.15-.2-.32a9.8 9.8 0 0 1-1.5-5.2c0-5.43 4.43-9.85 9.88-9.85 5.43 0 9.85 4.42 9.85 9.85 0 5.43-4.42 9.89-9.86 9.89Zm5.4-7.4c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>';
  var icon = fab.querySelector("svg").outerHTML;
  var pop = document.createElement("div");
  pop.className = "wa-pop";
  pop.id = "wa-pop";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Chat on WhatsApp");
  pop.innerHTML =
    '<div class="wa-hd">' + icon +
      '<div><b></b><span></span></div>' +
      '<button type="button" class="wa-x" aria-label="Close chat">\u00d7</button>' +
    '</div>' +
    '<div class="wa-bd"><p class="wa-msg"></p>' +
      '<a class="wa-go" target="_blank" rel="noopener">' + icon + '<span></span></a></div>';
  pop.querySelector("b").textContent = P.title;
  pop.querySelector(".wa-hd span").textContent = P.sub;
  pop.querySelector(".wa-msg").textContent = P.msg;
  pop.querySelector(".wa-go span").textContent = P.cta;
  pop.querySelector(".wa-go").href = link("chat");
  document.body.appendChild(pop);

  var closeBtn = pop.querySelector(".wa-x");
  fab.setAttribute("aria-controls", "wa-pop");
  fab.setAttribute("aria-expanded", "false");

  function setOpen(open) {
    pop.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) closeBtn.focus(); else if (pop.contains(document.activeElement)) fab.focus();
  }

  fab.addEventListener("click", function (e) { e.preventDefault(); setOpen(!pop.classList.contains("open")); });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && pop.classList.contains("open")) setOpen(false); });
  document.addEventListener("click", function (e) {
    if (pop.classList.contains("open") && !pop.contains(e.target) && !fab.contains(e.target)) setOpen(false);
  });
})();
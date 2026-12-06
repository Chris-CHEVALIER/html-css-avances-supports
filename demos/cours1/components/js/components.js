// Menu : aria-expanded dit au lecteur d'écran s'il est ouvert
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  menu.hidden = open;
});

// Modale native : focus gardé dedans, Échap, reste de la page inerte
const dialog = document.querySelector("#waitlist");
const message = document.querySelector("#message");

document.querySelector("#open-waitlist").addEventListener("click", () => {
  dialog.showModal();
});

// returnValue : la valeur du bouton qui a fermé la modale
dialog.addEventListener("close", () => {
  if (dialog.returnValue === "ok") {
    message.textContent = "C'est noté : nous vous écrirons.";
  }
});

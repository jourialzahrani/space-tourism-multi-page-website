// ===== منطق التابات (Destination / Crew / Technology) =====
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll("[data-panel]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.target;

    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });

    tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");
  });
});

// ===== منطق قائمة الهمبرغر (الموبايل) =====
const hamburgerBtn = document.querySelector(".hamburger-btn");
const mobileMenu = document.querySelector("#mobile-menu");
const closeBtn = document.querySelector(".close-btn");

hamburgerBtn?.addEventListener("click", () => {
  mobileMenu.hidden = false;
});

closeBtn?.addEventListener("click", () => {
  mobileMenu.hidden = true;
});

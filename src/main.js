// ===== منطق التابات (Destination / Crew / Technology) مع انتقال سلس =====
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll("[data-panel]");
const FADE_DURATION = 350; // بالمللي ثانية، لازم يطابق CSS transition

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.target;
    const currentPanel = [...panels].find((p) => !p.hidden);

    // لو ضغطت على نفس التاب المفعّل، ما نسوي شي
    if (currentPanel && currentPanel.id === targetId) return;

    // 1) نبدأ التلاشي (fade-out) للبانل الحالي
    if (currentPanel) currentPanel.classList.add("fade-out");

    tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");

    // 2) بعد ما يخلص التلاشي، نخفي القديم ونظهر الجديد بـ fade-in
    setTimeout(() => {
      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
        panel.classList.remove("fade-out");
      });
    }, FADE_DURATION);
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

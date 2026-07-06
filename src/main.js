// ===== منطق التابات (Destination / Crew / Technology) مع انتقال سلس =====
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll("[data-panel]");
const FADE_DURATION = 400; // بالمللي ثانية، لازم يطابق CSS transition لـ [data-panel]

// إعادة تشغيل أنيميشن عنصر معين (trick إعادة الـ reflow)
function retriggerAnimation(el) {
  if (!el) return;
  el.style.animation = "none";
  void el.offsetWidth; // يجبر المتصفح يعيد الحساب
  el.style.animation = "";
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.dataset.target;
    const currentPanel = [...panels].find((p) => !p.hidden);

    if (currentPanel && currentPanel.id === targetId) return;

    if (currentPanel) currentPanel.classList.add("fade-out");

    tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
    tab.setAttribute("aria-selected", "true");

    setTimeout(() => {
      panels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
        panel.classList.remove("fade-out");
      });

      // نعيد تشغيل أنيميشن دخول النص بالبانل الجديد
      const newPanel = document.getElementById(targetId);
      const infoEl = newPanel?.querySelector(
        ".destination-info, .crew-info, .technology-info",
      );
      retriggerAnimation(infoEl);
    }, FADE_DURATION);
  });
});

// ===== انتقال سلس عند مغادرة الصفحة (روابط التنقل) =====
document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href) return;

    e.preventDefault();
    document.body.classList.add("page-exit");

    setTimeout(() => {
      window.location.href = href;
    }, 300);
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

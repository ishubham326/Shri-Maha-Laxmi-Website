/* Optional enhancements for the SML refresh. Load after the page scripts. */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hero = document.querySelector(".hero");
  const toggle = document.createElement("button");
  const storageKey = "sml-motion-off";
  const animations = new Set();
  let paused = false;
  try {
    paused = localStorage.getItem(storageKey) === "true";
  } catch {
    // The toggle also works when the browser blocks storage.
  }

  function updateMotion() {
    const off = paused || reduced.matches;
    root.classList.toggle("motion-off", off);
    const label = paused ? "Play animations" : "Pause animations";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    if (off) {
      animations.forEach((animation) => animation.cancel());
      // Resuming should never replay the entrance of visible content.
      document
        .querySelectorAll(".revealed")
        .forEach((item) => item.classList.remove("revealed"));
    }
  }

  updateMotion();
  reduced.addEventListener("change", updateMotion);
  if (!root.classList.contains("motion-off")) {
    document.querySelector(".hero, .page-title")?.classList.add("revealed");
  }

  /*=============== HERO ===============*/
  if (hero) {
    toggle.type = "button";
    toggle.className = "motion-toggle";
    toggle.addEventListener("click", () => {
      paused = !paused;
      updateMotion();
      try {
        localStorage.setItem(storageKey, String(paused));
      } catch {
        // Keep the preference for this page only.
      }
    });
    hero.append(toggle);

    // Fixed positions leave the headline and Maa's face clear.
    const points = [
      [49, 34],
      [53, 61],
      [56, 91],
      [58, 38],
      [60, 71],
      [63, 21],
      [79, 25],
      [81, 55],
      [83, 83],
      [87, 36],
      [90, 70],
      [96, 60],
      [47, 89],
      [52, 16],
      [85, 65],
      [57, 54],
      [88, 20],
      [92, 86],
    ];
    const dust = document.createElement("div");
    dust.className = "gold-dust";
    dust.setAttribute("aria-hidden", "true");
    points.forEach(([x, y], i) => {
      const speck = document.createElement("i");
      speck.style.left = x + "%";
      speck.style.top = y + "%";
      speck.style.setProperty("--time", 6 + (i % 5) + "s");
      speck.style.setProperty("--delay", -i * 1.37 + "s");
      speck.style.setProperty("--drift", ((i % 3) - 1) * 12 + "px");
      dust.append(speck);
    });
    hero.querySelector(".art")?.prepend(dust);
  }

  /*=============== SECTION HEADINGS ===============*/
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) {
          hero.classList.toggle("in-view", entry.isIntersecting);
        } else if (entry.isIntersecting) {
          if (!root.classList.contains("motion-off"))
            entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      }
    });
    document
      .querySelectorAll(".hero, .heading, .profile")
      .forEach((section) => {
        observer.observe(section);
      });
  }

  /*=============== NAVIGATION ===============*/
  const menu = document.getElementById("nav-menu");
  if (menu) {
    const line = document.createElement("span");
    line.className = "nav-indicator";
    line.setAttribute("aria-hidden", "true");
    menu.append(line);
    const home = menu.querySelector("a[aria-current]");

    function moveLine(link) {
      line.style.opacity = link ? 1 : 0;
      if (!link) return;
      const x =
        link.getBoundingClientRect().left - menu.getBoundingClientRect().left;
      line.style.transform = "translateX(" + x + "px)";
      line.style.width = link.offsetWidth + "px";
    }

    function resetLine() {
      moveLine(menu.querySelector("a:focus-visible, a:hover") || home);
    }
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("pointerenter", () => moveLine(link));
      link.addEventListener("focus", () => moveLine(link));
    });
    menu.addEventListener("pointerleave", resetLine);
    menu.addEventListener("focusout", () => requestAnimationFrame(resetLine));
    window.addEventListener("resize", resetLine);
    toggle.addEventListener("click", resetLine);
    reduced.addEventListener("change", resetLine);
    document.fonts.ready.then(resetLine);
    resetLine();
  }

  /*=============== CALENDAR & PHOTOS ===============*/
  // Watch the existing page updates, including keyboard and swipe changes.
  // The calendar and gallery still own all data and button handlers.
  if (!Element.prototype.animate) return;
  function slide(element, frames, duration, cleanup) {
    const animation = element.animate(frames, {
      duration,
      easing: "cubic-bezier(.22,.65,.28,1)",
    });
    animations.add(animation);
    animation.onfinish = animation.oncancel = () => {
      animations.delete(animation);
      if (cleanup) cleanup();
    };
    return animation;
  }

  const dates = document.getElementById("dates");
  const picker = document.getElementById("picker");
  if (dates && picker) {
    let last = picker.selectedIndex;
    let moving;
    const onMonthChange = new MutationObserver(() => {
      const previous = last;
      last = picker.selectedIndex;
      if (
        previous < 0 ||
        previous === last ||
        root.classList.contains("motion-off")
      )
        return;
      moving?.cancel();
      const start = last > previous ? "22px" : "-22px";
      moving = slide(
        dates,
        [
          { opacity: 0.35, transform: "translateX(" + start + ")" },
          { opacity: 1, transform: "translateX(0)" },
        ],
        280,
      );
    });
    onMonthChange.observe(dates, { childList: true });
  }

  const stack = document.querySelector(".album .stack");
  const front = stack?.querySelector(".front");
  if (front) {
    let outgoing;
    const onPhotoChange = new MutationObserver(([change]) => {
      const old = change.oldValue;
      if (
        !old ||
        old === front.getAttribute("src") ||
        root.classList.contains("motion-off")
      )
        return;
      if (document.querySelector("#photo[open]")) return;

      // Keep a temporary copy of the preceding photo over the new one.
      outgoing?.cancel();
      stack.querySelector(".outgoing")?.remove();
      const card = document.createElement("img");
      card.src = old;
      card.alt = "";
      card.className = "outgoing";
      stack.append(card);
      const next =
        stack.querySelector(".back-left")?.getAttribute("src") === old;
      const dx = next ? "-26%" : "26%";
      const angle = next ? "-8deg" : "8deg";
      outgoing = slide(
        card,
        [
          { opacity: 1, transform: "none" },
          {
            opacity: 0,
            transform: "translateX(" + dx + ") rotate(" + angle + ")",
          },
        ],
        360,
        () => card.remove(),
      );
    });
    onPhotoChange.observe(front, {
      attributeFilter: ["src"],
      attributeOldValue: true,
    });
  }
})();

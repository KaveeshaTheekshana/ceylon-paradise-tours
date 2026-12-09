(() => {
  "use strict";

  const WHATSAPP_NUMBER = "94775872075"; // +94 77 587 2075

  /* =========================================================
     0. KAVEEZ SENTINEL — DOMAIN LOCK, ANTI-COPY & DEVTOOLS GUARD
     ========================================================= */
  const _ua = navigator.userAgent || "";
  const _isBot = /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandex|applebot|facebookexternalhit|twitterbot|whatsapp|linkedinbot/i.test(_ua);
  const _allowedB64 = ["Y2V5bG9ucGFyYWRpc2V0b3VyLmNvbQ==", "d3d3LmNleWxvbnBhcmFkaXNldG91ci5jb20=", "a2F2ZWVzaGF0aGVla3NoYW5hLmdpdGh1Yi5pbw=="];
  const _host = (location.hostname || "").toLowerCase();

  function showSentinelLock(code, heading, desc) {
    document.documentElement.classList.remove("ks-verified", "ks-ready");
    document.documentElement.classList.add("ks-tampered");
    const existingFb = document.getElementById("ksLockFallback");
    if (existingFb) existingFb.remove();
    if (document.getElementById("ksLockScreen")) return;

    // Stop media downloads & clear protected DOM before media renders
    document.querySelectorAll("img").forEach((img) => {
      img.removeAttribute("src");
    });
    document.querySelectorAll("header, main, footer, .floating-whatsapp, .tour-modal, .lightbox").forEach((el) => {
      el.remove();
    });

    const lock = document.createElement("div");
    lock.id = "ksLockScreen";
    lock.className = "ks-lock-screen";
    lock.innerHTML =
      `<div class="ks-lock-card" role="alert">` +
      `<span class="ks-lock-brand">KAVEEZ SENTINEL</span>` +
      `<div class="ks-lock-title">${heading}</div>` +
      `<p class="ks-lock-msg">${desc}</p>` +
      `<a href="https://kaveesha.top/" target="_blank" rel="noopener noreferrer" class="ks-lock-btn">` +
      `Contact Developer &mdash; Kaveesha Theekshana &rarr;` +
      `</a>` +
      `<div class="ks-lock-code">${code}</div>` +
      `</div>`;
    document.body.appendChild(lock);
  }

  function isAuthorizedOrigin() {
    if (_isBot) return true;
    if (location.protocol === "file:" || !_host) return false;
    return _allowedB64.some((b) => {
      try { return _host === atob(b); } catch { return false; }
    });
  }

  const headGuardEl = document.getElementById("ks-sentinel");
  if (
    window.__KS_BLOCKED ||
    !headGuardEl ||
    window.__KS_KEY !== "cpt_ks_9477_ok" ||
    !isAuthorizedOrigin()
  ) {
    const errCode = window.__KS_BLOCKED || "ERR_ORIGIN_MISMATCH";
    const errTitle = errCode === "ERR_DEVTOOLS_DETECTED" ? "403 | Security Lock" : "403 | Unauthorized Host";
    const errText = errCode === "ERR_DEVTOOLS_DETECTED"
      ? "Developer tools inspection is blocked. This protected source code cannot be inspected or copied."
      : "Domain verification failed. This source code is protected and cannot be executed outside its authorized cloud environment.";
    showSentinelLock(errCode, errTitle, errText);
    return;
  }

  // Verified authorized environment
  window.__KS_JS_ACTIVE = true;
  document.documentElement.classList.add("ks-verified");

  // Auto-update copyright year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (!_isBot) {
    // Block right-click, copy, cut, drag, and paste outside booking inputs
    const isFormField = (el) => el && el.closest && el.closest("#bookingForm input, #bookingForm textarea, #bookingForm select");

    document.addEventListener("contextmenu", (e) => e.preventDefault());
    document.addEventListener("dragstart", (e) => e.preventDefault());
    ["copy", "cut", "selectstart"].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        if (!isFormField(e.target)) e.preventDefault();
      });
    });
    document.addEventListener("paste", (e) => {
      if (!isFormField(e.target)) e.preventDefault();
    });

    // Block DevTools, View-Source, Save-Page & Print shortcuts
    document.addEventListener("keydown", (e) => {
      const k = (e.key || "").toUpperCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;
      const isDevShortcut =
        e.key === "F12" ||
        (ctrlOrMeta && e.shiftKey && ["I", "J", "C", "K"].includes(k)) ||
        (ctrlOrMeta && ["U", "S", "P"].includes(k));
      if (isDevShortcut) {
        e.preventDefault();
        e.stopPropagation();
        try { Function("debugger")(); } catch (_) {}
        showSentinelLock(
          "ERR_DEVTOOLS_DETECTED",
          "403 | Security Lock",
          "Developer tools and source inspection are disabled on this protected site."
        );
      }
    });

    // Continuous DevTools debugger timing trap (works docked & undocked, zero sidebar false positives)
    let _lockedByDev = false;
    const triggerDevLock = () => {
      if (!_lockedByDev) {
        _lockedByDev = true;
        showSentinelLock(
          "ERR_DEVTOOLS_DETECTED",
          "403 | Security Lock",
          "Developer tools inspection is blocked. This protected source code cannot be inspected or copied."
        );
      }
    };

    const checkDevTools = () => {
      const t0 = performance.now();
      try { (function () {}).constructor("debugger")(); } catch (_) {}
      const t1 = performance.now();
      if (t1 - t0 > 250) {
        triggerDevLock();
      }
    };

    window.setInterval(checkDevTools, 600);
  }

  /* =========================================================
     1. SCROLL REVEAL (Lightweight IntersectionObserver)
     ========================================================= */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* =========================================================
     2. HERO AUTO-SLIDER + ARROWS + MOBILE STORY BARS
     ========================================================= */
  const slideMeta = [
    {
      eyebrow: "CEYLON PARADISE TRAVELS AND TOUR",
      title: "Ancient Wonders<br /><em>of Sri Lanka</em>",
      desc: "Climb Sigiriya's legendary rock fortress, ride misty tea-country rails, and track wild leopards & blue whales with your private chauffeur-guide."
    },
    {
      eyebrow: "MISTY TEA HIGHLANDS",
      title: "Tea Country<br /><em>Nuwara Eliya &amp; Ella</em>",
      desc: "Glide across Ella's iconic Nine Arch Bridge through misty tea plantations, waterfalls, and cool mountain towns."
    },
    {
      eyebrow: "UNESCO HERITAGE COAST",
      title: "Galle Fort &amp;<br /><em>Southern Coast</em>",
      desc: "Stroll cobblestone ramparts inside 17th-century Galle Fort as golden sunsets meet the Indian Ocean."
    },
    {
      eyebrow: "OCEAN EXPEDITIONS",
      title: "Whale Watching<br /><em>in Mirissa</em>",
      desc: "Sail from Mirissa at dawn to witness majestic blue whales and playful dolphins in deep turquoise waters."
    },
    {
      eyebrow: "TROPICAL ISLAND SHORES",
      title: "Golden Shores &amp;<br /><em>Coral Lagoons</em>",
      desc: "Unwind along palm-fringed bays, coral reefs, and historic coastal lighthouses at your own private pace."
    }
  ];

  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
  const storyBars = document.querySelectorAll("#mobileStoryBars .story-bar");
  const eyebrowEl = document.getElementById("heroEyebrow");
  const titleEl = document.getElementById("heroTitle");
  const descEl = document.getElementById("heroDesc");
  const heroSection = document.querySelector(".hero-section");

  let activeSlide = 0;
  let slideTimer = null;
  const SLIDE_INTERVAL = 4800;

  function syncStoryBars(idx) {
    storyBars.forEach((bar, i) => {
      bar.classList.remove("is-active", "is-done");
      if (i < idx) bar.classList.add("is-done");
      if (i === idx) {
        void bar.offsetWidth;
        bar.classList.add("is-active");
      }
    });
  }

  function goToSlide(index) {
    const next = (index + slides.length) % slides.length;
    if (next === activeSlide) return;

    slides[activeSlide].classList.remove("is-active");
    dots[activeSlide].classList.remove("is-active");
    dots[activeSlide].setAttribute("aria-selected", "false");

    activeSlide = next;

    slides[activeSlide].classList.add("is-active");
    dots[activeSlide].classList.add("is-active");
    dots[activeSlide].setAttribute("aria-selected", "true");
    syncStoryBars(activeSlide);

    const meta = slideMeta[activeSlide];
    if (meta) {
      if (eyebrowEl) eyebrowEl.textContent = meta.eyebrow;
      if (titleEl) titleEl.innerHTML = meta.title;
      if (descEl) descEl.textContent = meta.desc;
    }
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideTimer = window.setInterval(() => goToSlide(activeSlide + 1), SLIDE_INTERVAL);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  if (slides.length > 1) {
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.index));
        startAutoSlide();
      });
    });

    if (heroPrev) {
      heroPrev.addEventListener("click", () => {
        goToSlide(activeSlide - 1);
        startAutoSlide();
      });
    }

    if (heroNext) {
      heroNext.addEventListener("click", () => {
        goToSlide(activeSlide + 1);
        startAutoSlide();
      });
    }

    let touchStartX = 0;
    heroSection.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    heroSection.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff < 0 ? activeSlide + 1 : activeSlide - 1);
        startAutoSlide();
      }
    }, { passive: true });

    startAutoSlide();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoSlide();
    } else {
      startAutoSlide();
    }
  });

  /* =========================================================
     3. COLLAGE LIGHTBOX PREVIEW
     ========================================================= */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox) {
    document.querySelectorAll(".collage-card, .leaf-card").forEach((card) => {
      card.addEventListener("click", () => {
        const img = card.querySelector("img");
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = card.dataset.caption || "";
        lightbox.hidden = false;
      });
    });

    lightboxClose.addEventListener("click", () => {
      lightbox.hidden = true;
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.hidden = true;
    });
  }

  /* =========================================================
     4. TOUR DETAILS MODAL
     ========================================================= */
  const tourModal = document.getElementById("tourModal");
  const tourModalClose = document.getElementById("tourModalClose");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalRoute = document.getElementById("modalRoute");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalPrice = document.getElementById("modalPrice");
  const modalBookBtn = document.getElementById("modalBookBtn");

  let selectedModalTour = { days: "10", pkg: "10-Day Classic Sri Lanka Circuit ($900)" };

  document.querySelectorAll(".open-tour-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const { title, days, price, pkg, route, highlights } = btn.dataset;
      selectedModalTour = { days, pkg };

      modalMeta.textContent = `${days} DAYS · CEYLON PARADISE TRAVELS AND TOUR`;
      modalTitle.textContent = title;
      modalRoute.textContent = `Route: ${route}`;
      modalPrice.textContent = price;

      modalHighlights.innerHTML = "";
      (highlights || "").split("|").forEach((item) => {
        if (!item.trim()) return;
        const li = document.createElement("li");
        li.textContent = item.trim();
        modalHighlights.appendChild(li);
      });

      tourModal.hidden = false;
    });
  });

  if (tourModalClose) {
    tourModalClose.addEventListener("click", () => {
      tourModal.hidden = true;
    });
  }

  if (tourModal) {
    tourModal.addEventListener("click", (e) => {
      if (e.target === tourModal) tourModal.hidden = true;
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) lightbox.hidden = true;
      if (tourModal && !tourModal.hidden) tourModal.hidden = true;
    }
  });

  /* =========================================================
     5. MOBILE MENU DRAWER
     ========================================================= */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* =========================================================
     6. BOOKING FORM -> AUTO-REDIRECT TO WHATSAPP (+94 77 587 2075)
     ========================================================= */
  const bookDays = document.getElementById("bookDays");
  const bookVehicle = document.getElementById("bookVehicle");
  const bookGuests = document.getElementById("bookGuests");
  const bookDate = document.getElementById("bookDate");
  const bookPackage = document.getElementById("bookPackage");
  const bookNotes = document.getElementById("bookNotes");

  if (bookDate) {
    bookDate.min = new Date().toISOString().split("T")[0];
  }

  if (modalBookBtn) {
    modalBookBtn.addEventListener("click", () => {
      if (bookDays) bookDays.value = selectedModalTour.days;
      if (bookPackage) {
        const match = Array.from(bookPackage.options).find((o) => o.value === selectedModalTour.pkg);
        bookPackage.value = match ? selectedModalTour.pkg : "Custom Tailor-Made Sri Lanka Tour";
      }
      tourModal.hidden = true;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  }

  document.querySelectorAll(".exp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const exp = btn.closest(".exp-card").dataset.exp;
      if (bookNotes && exp) {
        bookNotes.value = `Interested in: ${exp}.`;
      }
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll(".select-route-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const { routePkg, routeDays, routeNote } = btn.dataset;
      if (bookDays && routeDays) bookDays.value = routeDays;
      if (bookPackage && routePkg) {
        const match = Array.from(bookPackage.options).find((o) => o.value === routePkg);
        bookPackage.value = match ? routePkg : "Custom Tailor-Made Sri Lanka Tour";
      }
      if (bookNotes && routeNote) bookNotes.value = routeNote;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-select-tour]").forEach((card) => {
    card.addEventListener("click", () => {
      const spot = card.dataset.selectTour;
      if (bookNotes && spot) {
        bookNotes.value = `Would love to include ${spot} in my Sri Lanka itinerary.`;
      }
    });
  });

  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingSummaryText = document.getElementById("bookingSummaryText");
  const whatsappSendBtn = document.getElementById("whatsappSendBtn");
  const editBookingBtn = document.getElementById("editBookingBtn");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("bookName");
      const emailInput = document.getElementById("bookEmail");
      const phoneInput = document.getElementById("bookPhone");

      let valid = true;
      [nameInput, emailInput, phoneInput].forEach((input) => {
        const empty = !input.value.trim();
        input.classList.toggle("is-invalid", empty);
        if (empty) valid = false;
      });

      if (!valid) {
        const firstInvalid = bookingForm.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const guestName = nameInput.value.trim();
      const guestEmail = emailInput.value.trim();
      const guestPhone = phoneInput.value.trim();
      const days = Math.max(1, Number(bookDays.value) || 10);
      const rate = bookVehicle.value === "van" ? 135 : 90;
      const total = days * rate;
      const vehicleName = bookVehicle.value === "van" ? "Luxury KDH Van ($135/day)" : "Private Sedan Car ($90/day)";
      const guestsLabel = bookGuests.options[bookGuests.selectedIndex].text;
      const dateText = bookDate.value ? bookDate.value : "Flexible dates";
      const pkgText = bookPackage.value;
      const notesText = bookNotes.value.trim() || "No extra notes";

      const formattedMessage = [
        "*NEW TOUR BOOKING - CEYLON PARADISE TRAVELS AND TOUR*",
        "----------------------------------------",
        `*Guest Name:* ${guestName}`,
        `*Email:* ${guestEmail}`,
        `*WhatsApp / Phone:* ${guestPhone}`,
        `*Tour Package:* ${pkgText}`,
        `*Arrival Date:* ${dateText}`,
        `*Trip Duration:* ${days} Days`,
        `*Travelers:* ${guestsLabel}`,
        `*Vehicle:* ${vehicleName}`,
        `*Estimated Rate:* $${total.toLocaleString("en-US")} USD`,
        `*Notes / Must-See:* ${notesText}`,
        "----------------------------------------",
        "Sent via ceylonparadisetour.com"
      ].join("\n");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;

      bookingSummaryText.innerHTML =
        `Thank you, <strong>${escapeHtml(guestName)}</strong>! ` +
        `Opening WhatsApp (<strong>+94 77 587 2075</strong>) in a new tab with your formatted ` +
        `<strong>${escapeHtml(pkgText)}</strong> booking details.`;

      whatsappSendBtn.href = waUrl;
      whatsappSendBtn.target = "_blank";
      whatsappSendBtn.rel = "noopener noreferrer";
      bookingForm.hidden = true;
      bookingSuccess.hidden = false;

      // Open WhatsApp in a separate tab without navigating away from this site
      const tempLink = document.createElement("a");
      tempLink.href = waUrl;
      tempLink.target = "_blank";
      tempLink.rel = "noopener noreferrer";
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();
    });

    if (editBookingBtn) {
      editBookingBtn.addEventListener("click", () => {
        bookingSuccess.hidden = true;
        bookingForm.hidden = false;
      });
    }
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }
})();

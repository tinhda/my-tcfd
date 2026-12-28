/**
 * TruCare Family Dentistry — Interactive Enhancements & Archy-Ready Booking Engine
 */
(function () {
  "use strict";

  const config = window.TRUCARE_CONFIG || {};

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll Shadow
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };

    const openDrawer = () => {
      mobileDrawer.classList.add("is-open");
      mobileDrawer.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("is-open");
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    mobileDrawer.addEventListener("click", (event) => {
      if (event.target === mobileDrawer) {
        closeDrawer();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        closeDrawer();
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && mobileDrawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Live Office Hours Status (Eastern Time + 3rd Friday Rule)
     ------------------------------------------------------------------------ */
  function getGreenbeltOfficeStatus() {
    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        weekday: "short",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      });

      const parts = {};
      for (const part of formatter.formatToParts(now)) {
        parts[part.type] = part.value;
      }

      const weekday = parts.weekday; // Sun, Mon, Tue, Wed, Thu, Fri, Sat
      const dayOfMonth = parseInt(parts.day, 10);
      const hour = parseInt(parts.hour, 10) % 24;
      const minute = parseInt(parts.minute, 10);
      const currentMinutes = hour * 60 + minute;

      const isThirdFriday = weekday === "Fri" && dayOfMonth >= 15 && dayOfMonth <= 21;
      const isOpenDay = ["Tue", "Wed", "Thu", "Fri"].includes(weekday);
      const openMinute = 8 * 60; // 8:00 AM
      const closeMinute = isThirdFriday ? 12 * 60 : 16 * 60; // 12:00 PM on 3rd Fri, else 4:00 PM

      if (isOpenDay && currentMinutes >= openMinute && currentMinutes < closeMinute) {
        const closeLabel = isThirdFriday ? "12:00 PM (3rd Friday)" : "4:00 PM";
        return {
          open: true,
          text: `Open now · Closes at ${closeLabel}`,
        };
      }

      if (isOpenDay && currentMinutes < openMinute) {
        return {
          open: false,
          text: isThirdFriday
            ? "Opens today at 8:00 AM (closes 12:00 PM)"
            : "Opens today at 8:00 AM",
        };
      }

      // Determine next open day
      if (weekday === "Tue" || weekday === "Wed" || weekday === "Thu") {
        return { open: false, text: "Closed now · Opens tomorrow at 8:00 AM" };
      }
      return { open: false, text: "Closed now · Opens Tuesday at 8:00 AM" };
    } catch (_err) {
      return { open: false, text: "Tue–Fri, 8:00 AM – 4:00 PM" };
    }
  }

  const statusTargets = document.querySelectorAll("[data-office-status]");
  if (statusTargets.length > 0) {
    const status = getGreenbeltOfficeStatus();
    statusTargets.forEach((el) => {
      el.textContent = status.text;
      el.classList.remove("status-badge--open", "status-badge--closed");
      el.classList.add(status.open ? "status-badge--open" : "status-badge--closed");
    });
  }

  /* ------------------------------------------------------------------------
     4. Services Category Filter (/services)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll("[data-service-filter]");
  const serviceCards = document.querySelectorAll("[data-service-category]");

  if (filterButtons.length > 0 && serviceCards.length > 0) {
    const applyFilter = (category) => {
      filterButtons.forEach((btn) => {
        const active = btn.getAttribute("data-service-filter") === category;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      serviceCards.forEach((card) => {
        const match =
          category === "all" || card.getAttribute("data-service-category") === category;
        card.hidden = !match;
      });
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-service-filter"));
      });
    });

    // If page loaded with a hash matching a service category, show all & scroll cleanly
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      const matchingCard = document.getElementById(targetId);
      if (matchingCard) {
        applyFilter("all");
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. Archy-Ready Booking Integration (Google Form now -> Archy later)
     ------------------------------------------------------------------------ */
  const bookingCfg = config.booking || {};
  const bookingMode = bookingCfg.mode || "google-form";
  const archyCfg = bookingCfg.archy || {};
  const googleFormCfg = bookingCfg.googleForm || {};

  // Update global booking CTA links if switched to Archy external link mode
  if (bookingMode === "archy-link" && archyCfg.bookingUrl) {
    document.querySelectorAll("[data-booking-cta]").forEach((anchor) => {
      anchor.setAttribute("href", archyCfg.bookingUrl);
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    });
  }

  // Load Archy JavaScript widget globally if switched to archy-widget mode
  if (bookingMode === "archy-widget" && archyCfg.widgetScriptUrl) {
    const script = document.createElement("script");
    script.src = archyCfg.widgetScriptUrl;
    script.async = true;
    const attrs = archyCfg.widgetScriptAttributes || {};
    Object.keys(attrs).forEach((key) => script.setAttribute(key, attrs[key]));
    document.head.appendChild(script);
  }

  // Render the Booking Panel on the Contact page
  const bookingMount = document.getElementById("booking-mount");
  if (bookingMount) {
    const titleEl = document.getElementById("booking-panel-title");
    const subtitleEl = document.getElementById("booking-panel-subtitle");
    const fallbackLink = document.getElementById("booking-fallback-link");

    if (bookingMode === "archy-iframe" && archyCfg.embedUrl) {
      if (titleEl) titleEl.textContent = archyCfg.title || "Book Your Appointment Online";
      if (subtitleEl) subtitleEl.textContent = archyCfg.subtitle || "";
      if (fallbackLink) {
        fallbackLink.href = archyCfg.bookingUrl || archyCfg.embedUrl;
        fallbackLink.textContent = "Open scheduler in a new tab";
      }

      const iframe = document.createElement("iframe");
      iframe.src = archyCfg.embedUrl;
      iframe.title = "Online Appointment Scheduler — TruCare Family Dentistry";
      iframe.style.height = `${archyCfg.heightPx || 820}px`;
      iframe.loading = "lazy";
      bookingMount.innerHTML = "";
      bookingMount.appendChild(iframe);
    } else if (bookingMode === "archy-link" && archyCfg.bookingUrl) {
      if (titleEl) titleEl.textContent = archyCfg.title || "Book Your Appointment Online";
      if (subtitleEl) subtitleEl.textContent = archyCfg.subtitle || "";
      if (fallbackLink) fallbackLink.style.display = "none";

      bookingMount.innerHTML = `
        <div class="booking-external-card">
          <h3>Real-Time Online Scheduling</h3>
          <p class="lead">Choose your appointment type and preferred time slot directly through our secure patient booking portal.</p>
          <a class="btn btn--primary" href="${archyCfg.bookingUrl}" target="_blank" rel="noopener noreferrer">
            ${archyCfg.ctaLabel || "Schedule Online"}
          </a>
          <p style="font-size: 0.88rem;">Prefer to talk with Kai or our front desk? Call <a href="tel:+13014418686">(301) 441-8686</a> (call only) or text <a href="sms:+12404335165">(240) 433-5165</a> (SMS only).</p>
        </div>
      `;
    } else {
      // Default active mode: Dr. Tran's live Google Appointment Request Form
      if (titleEl && googleFormCfg.title) titleEl.textContent = googleFormCfg.title;
      if (subtitleEl && googleFormCfg.subtitle) subtitleEl.textContent = googleFormCfg.subtitle;
      if (fallbackLink && googleFormCfg.directUrl) {
        fallbackLink.href = googleFormCfg.directUrl;
      }

      if (googleFormCfg.embedUrl) {
        const iframe = document.createElement("iframe");
        iframe.src = googleFormCfg.embedUrl;
        iframe.title = "Appointment Request with Dr. Tran, DMD";
        iframe.style.height = `${googleFormCfg.heightPx || 1450}px`;
        iframe.setAttribute("marginheight", "0");
        iframe.setAttribute("marginwidth", "0");
        bookingMount.innerHTML = "";
        bookingMount.appendChild(iframe);
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. Online Appointment Request Form — Mutually-Exclusive YES/NO SMS Consent
     ------------------------------------------------------------------------ */
  const yesBox = document.getElementById("sms-consent-yes");
  const noBox = document.getElementById("sms-consent-no");
  const consentFeedback = document.getElementById("sms-consent-feedback");

  if (yesBox && noBox) {
    const updateConsentState = () => {
      yesBox.closest(".sms-checkbox-option")?.classList.toggle("is-checked", yesBox.checked);
      noBox.closest(".sms-checkbox-option")?.classList.toggle("is-checked", noBox.checked);

      const selectedChoice = yesBox.checked ? "YES" : noBox.checked ? "NO" : "";

      if (consentFeedback) {
        if (selectedChoice === "YES") {
          consentFeedback.hidden = false;
          consentFeedback.textContent =
            "SMS preference selected: YES — you agree to receive SMS text messages from TruCare Family Dentistry via (240) 433-5165. Please complete and submit the appointment form below.";
        } else if (selectedChoice === "NO") {
          consentFeedback.hidden = false;
          consentFeedback.textContent =
            "SMS preference selected: NO — you have opted out of SMS text messages from TruCare Family Dentistry. Please complete and submit the appointment form below.";
        } else {
          consentFeedback.hidden = true;
          consentFeedback.textContent = "";
        }
      }

      // If a Google Form SMS consent prefill entry ID is configured, sync the iframe URL
      const entryId = googleFormCfg.smsConsentEntryId;
      if (bookingMode === "google-form" && entryId && selectedChoice && bookingMount) {
        const iframe = bookingMount.querySelector("iframe");
        if (iframe && googleFormCfg.embedUrl) {
          const url = new URL(googleFormCfg.embedUrl);
          const prefillVal =
            selectedChoice === "YES"
              ? googleFormCfg.smsConsentYesValue || "YES"
              : googleFormCfg.smsConsentNoValue || "NO";
          url.searchParams.set(entryId, prefillVal);
          iframe.src = url.toString();
        }
      }
    };

    yesBox.addEventListener("change", () => {
      if (yesBox.checked) noBox.checked = false;
      updateConsentState();
    });

    noBox.addEventListener("change", () => {
      if (noBox.checked) yesBox.checked = false;
      updateConsentState();
    });
  }

  /* ------------------------------------------------------------------------
     7. Gentle Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length > 0 && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     8. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

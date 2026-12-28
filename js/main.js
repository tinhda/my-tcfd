/**
 * TruCare Family Dentistry — Dynamic Config Bindings, Live Hours & Archy-Ready Booking
 */
(function () {
  "use strict";

  const config = window.TRUCARE_CONFIG || {};
  const clinic = config.clinic || {};
  const hoursCfg = clinic.hours || {};

  /* ------------------------------------------------------------------------
     Helper: Safely resolve nested dot paths like "hours.openDaysSummary"
     ------------------------------------------------------------------------ */
  function resolvePath(obj, path) {
    return String(path || "")
      .split(".")
      .reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  /* ------------------------------------------------------------------------
     0. Apply Centralized Clinic Config Variables Across the DOM
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-cfg-text]").forEach((el) => {
    const val = resolvePath(clinic, el.getAttribute("data-cfg-text"));
    if (val !== undefined && val !== null) {
      el.textContent = String(val);
    }
  });

  document.querySelectorAll("[data-cfg-href]").forEach((el) => {
    const val = resolvePath(clinic, el.getAttribute("data-cfg-href"));
    if (val) {
      el.setAttribute("href", String(val));
    }
  });

  document.querySelectorAll("[data-cfg-src]").forEach((el) => {
    const val = resolvePath(clinic, el.getAttribute("data-cfg-src"));
    if (val && el.getAttribute("src") !== String(val)) {
      el.setAttribute("src", String(val));
    }
  });

  // Optional email link upgrade when clinic.emailHref is provided
  if (clinic.emailHref) {
    document.querySelectorAll("[data-cfg-email]").forEach((el) => {
      const label = clinic.emailDisplay || clinic.emailHref.replace(/^mailto:/i, "");
      if (el.tagName === "A") {
        el.href = clinic.emailHref;
        el.textContent = label;
      } else {
        const a = document.createElement("a");
        a.href = clinic.emailHref;
        a.className = el.className;
        a.textContent = label;
        el.replaceWith(a);
      }
    });
  }

  // Optional special hours note (hidden automatically when empty)
  document.querySelectorAll("[data-cfg-special-hours]").forEach((el) => {
    const note = (hoursCfg.specialNote || "").trim();
    if (note) {
      el.textContent = note;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  });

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
     3. Live Office Hours Status (Driven by clinic.hours.schedule & timezone)
     ------------------------------------------------------------------------ */
  function parseTimeToMinutes(hhmm) {
    const [h, m] = String(hhmm || "00:00").split(":").map((n) => parseInt(n, 10));
    return h * 60 + (m || 0);
  }

  function formatMinutes12h(totalMinutes) {
    const h24 = Math.floor(totalMinutes / 60) % 24;
    const m = totalMinutes % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${period}`;
  }

  function getGreenbeltOfficeStatus() {
    const fallbackText = hoursCfg.openDaysSummary || "Tue – Fri: 8:00 AM – 4:00 PM";
    try {
      const tz = clinic.timezone || "America/New_York";
      const schedule = hoursCfg.schedule || {
        Mon: null,
        Tue: { open: "08:00", close: "16:00" },
        Wed: { open: "08:00", close: "16:00" },
        Thu: { open: "08:00", close: "16:00" },
        Fri: { open: "08:00", close: "16:00" },
        Sat: null,
        Sun: null,
      };
      const dayOrder = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const dayNames = {
        Sun: "Sunday",
        Mon: "Monday",
        Tue: "Tuesday",
        Wed: "Wednesday",
        Thu: "Thursday",
        Fri: "Friday",
        Sat: "Saturday",
      };

      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      });

      const parts = {};
      for (const part of formatter.formatToParts(now)) {
        parts[part.type] = part.value;
      }

      const weekday = parts.weekday;
      const hour = parseInt(parts.hour, 10) % 24;
      const minute = parseInt(parts.minute, 10);
      const currentMinutes = hour * 60 + minute;

      const todaySlot = schedule[weekday];
      if (todaySlot && todaySlot.open && todaySlot.close) {
        const openMin = parseTimeToMinutes(todaySlot.open);
        const closeMin = parseTimeToMinutes(todaySlot.close);

        if (currentMinutes >= openMin && currentMinutes < closeMin) {
          return {
            open: true,
            text: `Open now · Closes at ${formatMinutes12h(closeMin)}`,
          };
        }

        if (currentMinutes < openMin) {
          return {
            open: false,
            text: `Opens today at ${formatMinutes12h(openMin)}`,
          };
        }
      }

      // Find next scheduled open day
      const todayIdx = dayOrder.indexOf(weekday);
      if (todayIdx !== -1) {
        for (let offset = 1; offset <= 7; offset += 1) {
          const nextKey = dayOrder[(todayIdx + offset) % 7];
          const nextSlot = schedule[nextKey];
          if (nextSlot && nextSlot.open) {
            const nextOpenLabel = formatMinutes12h(parseTimeToMinutes(nextSlot.open));
            const dayPhrase = offset === 1 ? "tomorrow" : dayNames[nextKey];
            return {
              open: false,
              text: `Closed now · Opens ${dayPhrase} at ${nextOpenLabel}`,
            };
          }
        }
      }

      return { open: false, text: fallbackText };
    } catch (_err) {
      return { open: false, text: fallbackText };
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
  const phoneDisplay = clinic.phoneDisplay || "(301) 441-8686";
  const phoneHref = clinic.phoneHref || "tel:+13014418686";
  const textDisplay = clinic.textDisplay || "(240) 433-5165";
  const textHref = clinic.textHref || "sms:+12404335165";
  const clinicName = clinic.name || "TruCare Family Dentistry";

  if (bookingMode === "archy-link" && archyCfg.bookingUrl) {
    document.querySelectorAll("[data-booking-cta]").forEach((anchor) => {
      anchor.setAttribute("href", archyCfg.bookingUrl);
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    });
  }

  if (bookingMode === "archy-widget" && archyCfg.widgetScriptUrl) {
    const script = document.createElement("script");
    script.src = archyCfg.widgetScriptUrl;
    script.async = true;
    const attrs = archyCfg.widgetScriptAttributes || {};
    Object.keys(attrs).forEach((key) => script.setAttribute(key, attrs[key]));
    document.head.appendChild(script);
  }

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
      iframe.title = `Online Appointment Scheduler — ${clinicName}`;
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
          <p style="font-size: 0.88rem;">Prefer to talk with Kai or our front desk? Call <a href="${phoneHref}">${phoneDisplay}</a> (call only) or text <a href="${textHref}">${textDisplay}</a> (SMS only).</p>
        </div>
      `;
    } else {
      if (titleEl && googleFormCfg.title) titleEl.textContent = googleFormCfg.title;
      if (subtitleEl && googleFormCfg.subtitle) subtitleEl.textContent = googleFormCfg.subtitle;
      if (fallbackLink && googleFormCfg.directUrl) {
        fallbackLink.href = googleFormCfg.directUrl;
      }

      if (googleFormCfg.embedUrl) {
        const iframe = document.createElement("iframe");
        iframe.src = googleFormCfg.embedUrl;
        iframe.title = `Appointment Request with ${clinic.doctor || "Dr. Tran, DMD"}`;
        iframe.style.height = `${googleFormCfg.heightPx || 1880}px`;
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
            `SMS preference selected: YES — you agree to receive SMS text messages from ${clinicName} via ${textDisplay}. Please complete and submit the appointment form below.`;
        } else if (selectedChoice === "NO") {
          consentFeedback.hidden = false;
          consentFeedback.textContent =
            `SMS preference selected: NO — you have opted out of SMS text messages from ${clinicName}. Please complete and submit the appointment form below.`;
        } else {
          consentFeedback.hidden = true;
          consentFeedback.textContent = "";
        }
      }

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

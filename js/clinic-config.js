/**
 * TruCare Family Dentistry — Central Site & Booking Configuration
 * ------------------------------------------------------------------
 * Edit this single file to update phone/text numbers, business hours,
 * address, email, Google rating, or online booking (Google Forms -> Archy).
 * Every page automatically reads from these variables via js/main.js.
 */
window.TRUCARE_CONFIG = {
  clinic: {
    // Practice identity
    name: "TruCare Family Dentistry",
    doctor: "Thanh Truc Tran, DMD",
    locationShort: "Greenbelt, MD",
    servingArea: "Serving Greenbelt, MD & surrounding communities",

    // Call-only voice phone number
    phoneDisplay: "(301) 441-8686",
    phoneHref: "tel:+13014418686",

    // Text / SMS-only number
    textDisplay: "(240) 433-5165",
    textHref: "sms:+12404335165",

    // Email (leave emailHref as "" to display plain text like "Upon request";
    // set emailHref to "mailto:office@mytcfd.com" when you publish an email)
    emailDisplay: "Upon request",
    emailHomeDisplay: "Available upon request",
    emailHref: "",

    // Physical address & Google Maps
    addressLine1: "8955 Edmonston Rd, Suite N",
    addressLine2: "Greenbelt, MD 20770",
    fullAddress: "8955 Edmonston Rd, Suite N, Greenbelt, MD 20770",
    mapsUrl: "https://maps.app.goo.gl/LpSqnfUsVtA1YP5A8",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3100.7714066115327!2d-76.9004878!3d38.9977132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7c3e3e21faf3d%3A0x3aab30ceb4e2d065!2sThanh%20Truc%20Tran%2C%20DMD!5e0!3m2!1sen!2sus!4v1753373266532!5m2!1sen!2sus",

    // Google Reviews summary
    rating: {
      score: "4.9",
      count: "198",
      source: "Google Reviews",
    },

    // Business hours (used for displayed hours AND the live Open/Closed status badge)
    timezone: "America/New_York",
    hours: {
      openDaysSummary: "Tue – Fri: 8:00 AM – 4:00 PM",
      openDaysLong: "Tuesday – Friday",
      openTimeRange: "8:00 AM – 4:00 PM",
      closedDaysSummary: "Sat – Mon: Closed",
      closedDaysLong: "Saturday – Monday",
      closedLabel: "Closed",
      compactLine: "Tue–Fri: 8:00 AM – 4:00 PM · Sat–Mon: Closed",
      fullLine: "Tuesday – Friday, 8:00 AM – 4:00 PM",
      // Optional temporary notice (e.g., holiday closure) — leave "" to hide
      specialNote: "",
      // Weekly schedule in 24-hour "HH:MM" format (set a day to null when closed)
      schedule: {
        Mon: null,
        Tue: { open: "08:00", close: "16:00", label: "8:00 AM – 4:00 PM" },
        Wed: { open: "08:00", close: "16:00", label: "8:00 AM – 4:00 PM" },
        Thu: { open: "08:00", close: "16:00", label: "8:00 AM – 4:00 PM" },
        Fri: { open: "08:00", close: "16:00", label: "8:00 AM – 4:00 PM" },
        Sat: null,
        Sun: null,
      },
    },
  },

  /**
   * BOOKING INTEGRATION SETTINGS
   * ------------------------------------------------------------------
   * Supported modes:
   *   1. "google-form"   -> (Current) Embeds Dr. Tran's Google Appointment Request Form
   *   2. "archy-iframe"  -> Embeds Archy's online booking scheduler directly inside the Contact page
   *   3. "archy-link"    -> Routes all "Book Appointment" buttons & booking card to Archy's hosted booking URL
   *   4. "archy-widget"  -> Loads Archy's embeddable <script> booking widget across the site
   *
   * HOW TO SWITCH TO ARCHY LATER:
   *   - If Archy gives you an embeddable URL: set `mode: "archy-iframe"` and paste the URL in `archy.embedUrl`.
   *   - If Archy gives you a direct booking page link: set `mode: "archy-link"` and paste the URL in `archy.bookingUrl`.
   *   - If Archy gives you a JavaScript widget snippet: set `mode: "archy-widget"` and configure `archy.widgetScriptUrl`.
   */
  booking: {
    mode: "google-form",

    googleForm: {
      embedUrl:
        "https://docs.google.com/forms/d/e/1FAIpQLSdJR6a2Fb7ItSNidjh0_PU2KLEk-J8O6x12siaO7gpV51krtg/viewform?embedded=true",
      directUrl:
        "https://docs.google.com/forms/d/e/1FAIpQLSdJR6a2Fb7ItSNidjh0_PU2KLEk-J8O6x12siaO7gpV51krtg/viewform",
      title: "Online Appointment Request Form",
      subtitle:
        "Use the secure form below to request your appointment. Once submitted, our team will review your request and contact you to confirm a date and time that works best for you.",
      heightPx: 1880,
      // Optional: if you add a YES/NO SMS consent question to your Google Form,
      // paste its prefill entry ID here (e.g. "entry.123456789") so checking YES/NO
      // on the page automatically prefills the embedded Google Form too.
      smsConsentEntryId: "",
      smsConsentYesValue: "YES",
      smsConsentNoValue: "NO",
    },

    archy: {
      // Paste your Archy online scheduling URL here when ready:
      embedUrl: "",
      bookingUrl: "",
      // Optional: paste Archy's floating/inline widget script URL if they provide a JS plugin:
      widgetScriptUrl: "",
      widgetScriptAttributes: {},
      title: "Book Your Appointment Online",
      subtitle:
        "Select your visit type and choose a real-time opening directly on Dr. Tran's schedule. New and returning patients welcome.",
      ctaLabel: "Schedule Online with Archy",
      heightPx: 820,
    },
  },
};

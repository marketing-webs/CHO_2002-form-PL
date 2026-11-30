// Cookie Consent Manager + Google Consent Mode v2
// Load this script in <head> before the GTM snippet (no defer/async).
(function () {
  "use strict";

  const COOKIE_NAME = "cookie_consent";
  const COOKIE_EXPIRY_DAYS = 365; // 12 miesięcy (365 dni)

  const DEFAULT_CONSENT = {
    essential: true,
    functional: false,
    analytical: false,
    marketing: false,
  };

  const DEFAULT_GOOGLE_CONSENT = {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  };

  window.dataLayer = window.dataLayer || [];

  if (typeof window.gtag !== "function") {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
  }

  function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = "expires=" + date.toUTCString();
    const stringifiedValue =
      typeof value === "object" ? JSON.stringify(value) : value;
    document.cookie =
      name + "=" + encodeURIComponent(stringifiedValue) + ";" + expires + ";path=/";
  }

  function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) {
        const cookieValue = c.substring(nameEQ.length, c.length);
        try {
          return decodeURIComponent(cookieValue);
        } catch (e) {
          return cookieValue;
        }
      }
    }
    return null;
  }

  function getSavedConsent() {
    const savedConsent = getCookie(COOKIE_NAME);

    if (!savedConsent) {
      return null;
    }

    try {
      return JSON.parse(savedConsent);
    } catch (e) {
      console.error("Error parsing cookie consent", e);
      return null;
    }

  }

  function mapConsentToGoogle(consentData) {
    const consent = Object.assign({}, DEFAULT_CONSENT, consentData || {});
    const analyticsConsent = consent.analytical ? "granted" : "denied";
    const marketingConsent = consent.marketing ? "granted" : "denied";

    return {
      ad_storage: marketingConsent,
      ad_user_data: marketingConsent,
      ad_personalization: marketingConsent,
      analytics_storage: analyticsConsent,
    };

  }

  function getDefaultGoogleConsent() {
    const savedConsent = getSavedConsent();
    return savedConsent
      ? mapConsentToGoogle(savedConsent)
      : DEFAULT_GOOGLE_CONSENT;
  }

  window.gtag("consent", "default", getDefaultGoogleConsent());

  function updateGoogleConsent(consentData) {
    window.gtag("consent", "update", mapConsentToGoogle(consentData));
  }

  function hasConsent() {
    return getSavedConsent() !== null;
  }

  function saveConsent(consentData) {
    setCookie(COOKIE_NAME, consentData, COOKIE_EXPIRY_DAYS);
    updateGoogleConsent(consentData);
    hideBanner();
    hideModal();
  }

  function showBanner() {
    const banner = document.getElementById("cookie-banner");
    if (banner) {
      banner.style.display = "block";
      setTimeout(() => {
        banner.classList.add("show");
      }, 10);
    }
  }

  function hideBanner() {
    const banner = document.getElementById("cookie-banner");
    if (banner) {
      banner.classList.remove("show");
      setTimeout(() => {
        banner.style.display = "none";
      }, 300);
    }
  }

  function showModal() {
    const modal = document.getElementById("cookie-modal-overlay");
    if (modal) {
      modal.style.display = "flex";
      const currentConsent = getSavedConsent();
      if (currentConsent) {
        if (document.getElementById("cookie-functional"))
          document.getElementById("cookie-functional").checked =
            !!currentConsent.functional;
        if (document.getElementById("cookie-analytical"))
          document.getElementById("cookie-analytical").checked =
            !!currentConsent.analytical;
        if (document.getElementById("cookie-marketing"))
          document.getElementById("cookie-marketing").checked =
            !!currentConsent.marketing;
      }
      setTimeout(() => {
        modal.classList.add("show");
      }, 10);
    }
  }

  function hideModal() {
    const modal = document.getElementById("cookie-modal-overlay");
    if (modal) {
      modal.classList.remove("show");
      setTimeout(() => {
        modal.style.display = "none";
      }, 300);
    }
  }

  function init() {
    if (!hasConsent()) {
      showBanner();
    }

    const acceptAllBtn = document.getElementById("cookie-accept-all");
    const acceptEssentialBtn = document.getElementById(
      "cookie-accept-essential"
    );
    const settingsBtn = document.getElementById("cookie-settings");

    if (acceptAllBtn) {
      acceptAllBtn.addEventListener("click", function (e) {
        e.preventDefault();
        saveConsent({
          essential: true,
          functional: true,
          analytical: true,
          marketing: true,
        });
      });
    }

    if (acceptEssentialBtn) {
      acceptEssentialBtn.addEventListener("click", function (e) {
        e.preventDefault();
        saveConsent({
          essential: true,
          functional: false,
          analytical: false,
          marketing: false,
        });
      });
    }

    if (settingsBtn) {
      settingsBtn.addEventListener("click", function (e) {
        e.preventDefault();
        showModal();
      });
    }

    const closeModalBtn = document.getElementById("cookie-modal-close");
    const saveSettingsBtn = document.getElementById("cookie-save-settings");
    const modalOverlay = document.getElementById("cookie-modal-overlay");

    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", hideModal);
    }

    if (modalOverlay) {
      modalOverlay.addEventListener("click", function (e) {
        if (e.target === modalOverlay) {
          hideModal();
        }
      });
    }

    if (saveSettingsBtn) {
      saveSettingsBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const consentData = {
          essential: true,
          functional: document.getElementById("cookie-functional").checked,
          analytical: document.getElementById("cookie-analytical").checked,
          marketing: document.getElementById("cookie-marketing").checked,
        };
        saveConsent(consentData);
      });
    }

  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.CookieConsent = {
    hasConsent: hasConsent,
    getCookie: getCookie,
    setCookie: setCookie,
    getSavedConsent: getSavedConsent,
    updateGoogleConsent: updateGoogleConsent,
  };
})();
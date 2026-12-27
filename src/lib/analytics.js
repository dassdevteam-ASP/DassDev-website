const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const IS_PRODUCTION = process.env.NODE_ENV === "production";

/**
 * Check whether Google Analytics is available.
 */
function isAnalyticsReady() {
  return (
    typeof window !== "undefined" &&
    typeof window.gtag === "function" &&
    Boolean(GA_ID)
  );
}

/**
 * Track custom GA4 events.
 *
 * @param {string} eventName
 * @param {Object} parameters
 */
export function trackEvent(eventName, parameters = {}) {
  if (!isAnalyticsReady()) {
    if (process.env.NODE_ENV === "development") {
      console.info("[GA4] Analytics not ready:", eventName);
    }

    return;
  }

  const eventParameters = {
    ...parameters,

    // Identify development vs production traffic.
    environment: IS_PRODUCTION ? "production" : "development",
    ...(IS_PRODUCTION ? {} : { debug_mode: true }),
  };

  window.gtag("event", eventName, eventParameters);

  if (process.env.NODE_ENV === "development") {
    console.info("[GA4 Event]", eventName, eventParameters);
  }
}

/**
 * Track CTA clicks.
 */
export function trackCTAClick({ buttonName, section, destination }) {
  trackEvent("contact_cta_click", {
    button_name: buttonName,
    section,
    destination,
  });
}

/**
 * Track service interest.
 */
export function trackServiceInterest(serviceName) {
  trackEvent("service_interest", {
    service_name: serviceName,
  });
}

/**
 * Track project interest.
 */
export function trackProjectView(projectName) {
  trackEvent("project_view", {
    project_name: projectName,
  });
}

/**
 * Track section navigation.
 */
export function trackSectionNavigation(sectionName) {
  trackEvent("section_navigation", {
    section_name: sectionName,
  });
}

/**
 * Track contact form start.
 */
export function trackFormStart(formName = "contact_form") {
  trackEvent("form_start", {
    form_name: formName,
  });
}

/**
 * Track successful lead submission.
 */
export function trackLeadGenerated() {
  trackEvent("generate_lead", {
    form_name: "contact_form",
  });
}

/**
 * Track form submission errors.
 */
export function trackFormError(errorType = "submission_error") {
  trackEvent("form_submit_error", {
    error_type: errorType,
  });
}

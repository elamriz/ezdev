const measurementId = "G-CNBXGY54EF";
const disabledFlag = `ga-disable-${measurementId}` as const;

const contactEvents = {
  whatsapp: "contact_whatsapp_click",
  email: "contact_email_click",
} as const;

type GoogleAnalyticsWindow = Window & {
  [disabledFlag]?: boolean;
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
};

let tagStarted = false;

export function startAnalytics() {
  const analytics = window as GoogleAnalyticsWindow;
  analytics[disabledFlag] = false;

  if (tagStarted) return;
  tagStarted = true;
  const dataLayer = (analytics.dataLayer ??= []);
  analytics.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params -- The Google tag queue uses the gtag arguments object.
    dataLayer.push(arguments);
  };
  analytics.gtag("js", new Date());
  analytics.gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: 60 * 60 * 24 * 180,
    cookie_update: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

export function stopAnalytics() {
  const analytics = window as GoogleAnalyticsWindow;
  analytics[disabledFlag] = true;

  const cookieNames = ["_ga", `_ga_${measurementId.slice(2)}`];
  const hostname = window.location.hostname;
  for (const name of cookieNames) {
    const expiredCookie = `${name}=; Path=/; Max-Age=0`;
    document.cookie = expiredCookie;
    if (hostname === "www.ryzq.dev" || hostname === "ryzq.dev") {
      document.cookie = `${expiredCookie}; Domain=ryzq.dev`;
    }
  }
}

export function trackContactClick(event: MouseEvent) {
  if (event.type === "auxclick" && event.button !== 1) return;
  const analytics = window as GoogleAnalyticsWindow;
  if (analytics[disabledFlag] || !(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>("a[data-contact-method]");
  const method = link?.dataset.contactMethod;
  if (method === "whatsapp" || method === "email") {
    analytics.gtag?.("event", contactEvents[method]);
  }
}

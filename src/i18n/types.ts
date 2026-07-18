import type { IconName } from "@/types/icons";

export type Locale = "el" | "en";

/** Add one key per page (e.g. "services", "menu", "about"). */
export type PageKey = "home" | "contact";

export interface FeatureItem {
  readonly icon: IconName;
  readonly title: string;
  readonly text: string;
}

export interface ProjectDetails {
  readonly title: string;
  readonly description: string;
  readonly role: string;
}

export interface Dictionary {
  readonly meta: Readonly<
    Record<PageKey, { readonly title: string; readonly description: string }>
  >;
  readonly nav: Readonly<Record<PageKey, string>>;
  readonly common: {
    readonly siteName: string;
    readonly tagline: string;
    readonly primaryCta: string;
    readonly callUs: string;
    readonly sendMessage: string;
    readonly viber: string;
    readonly whatsapp: string;
    /** Business-specific notice shown near contact points (hours, booking rules...). */
    readonly noticeTitle: string;
    readonly noticeBody: string;
    readonly openInMaps: string;
    readonly address: string;
    readonly menuOpen: string;
    readonly menuClose: string;
    readonly themeToggle: string;
    readonly langSwitch: string;
    readonly langSwitchShort: string;
    readonly footerRights: string;
    /** FIXED across projects — pairs with SITE.credit. Do not remove. */
    readonly footerCredit: string;
    readonly skipToContent: string;
    readonly followUs: string;
  };
  readonly home: {
    readonly heroKicker: string;
    readonly heroTitle: string;
    readonly heroSubtitle: string;
    readonly heroImageAlt: string;
    readonly introTitle: string;
    readonly introBody: string;
    readonly features: readonly FeatureItem[];
    readonly galleryTitle: string;
    readonly projects: Readonly<Record<string, ProjectDetails>>;
    readonly ctaTitle: string;
    readonly ctaBody: string;
  };
  readonly contact: {
    readonly title: string;
    readonly intro: string;
    readonly phonesTitle: string;
    readonly phonesBody: string;
    readonly messagingTitle: string;
    readonly messagingBody: string;
    readonly emailTitle: string;
    readonly visitTitle: string;
    readonly formTitle: string;
    readonly formIntro: string;
    readonly form: {
      readonly name: string;
      readonly phone: string;
      readonly email: string;
      readonly date: string;
      readonly type: string;
      readonly typeOptions: readonly string[];
      readonly message: string;
      readonly submit: string;
      readonly sending: string;
      readonly success: string;
      readonly error: string;
    };
    readonly mapTitle: string;
  };
}

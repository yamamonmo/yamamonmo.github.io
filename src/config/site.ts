import type { SiteConfig, ThemeConfig, SettingsConfig, UmamiAnalyticsConfig, AnalyticsConfig } from "../types";

export const SITE: SiteConfig = {
    website: "https://yamamonmo.github.io",
    author: "yamamonmo",
    desc: "人工知能を学ぶ学生、yamamonmo のポートフォリオ。AI・Web・3DCAD・ロボティクスの制作物と経歴を紹介しています。",
    title: "yamamonmo",
    ogImage: "/og.png",
    postPerPage: 5,
    favicon: "/favicon.svg",
    lang: "ja",
};

export const THEME_CONFIG: ThemeConfig = {
    lightAndDark: true,
    themeLight: "light_default",
    themeDark: "dark_notepad",
};

export const SETTINGS: SettingsConfig = {
    showTagsInNavbar: true,
    showRSSInFooter: true,
    addDevToolsInProduction: false,
};

const umami: UmamiAnalyticsConfig = {
    websiteId: "", // e.g., 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
    src: "https://cloud.umami.is/script.js", // Default Umami cloud script URL
}

export const ANALYTICS: AnalyticsConfig = {
    // Google Analytics 4 Measurement ID (e.g., 'G-XXXXXXXXXX')
    ga4Id: "G-4RSPS8JG3G",
    // Umami Analytics configuration
    umami: umami
};

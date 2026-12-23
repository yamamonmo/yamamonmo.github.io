import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "はじめに",
        subtitle: "",
        isActive: true,
    },
    blog: {
        title: "ブログ",
        subtitle: "学んだことや考えたことの記録。",
        isActive: true,
    },
    publications: {
        title: "論文",
        subtitle: "",
        isActive: false,
    },
    talks: {
        title: "発表",
        subtitle: "",
        isActive: false,
    },
    projects: {
        title: "制作物",
        subtitle: "これまでにつくったもの。",
        isActive: true,
    },
    teaching: {
        title: "担当授業",
        subtitle: "",
        isActive: false,
    },
    tags: {
        title: "タグ",
        subtitle: "話題ごとに記事や制作物を探せます。",
        isActive: true,
    },
    cv: {
        title: "経歴",
        subtitle: "これまでの歩み。",
        isActive: true,
    },
};

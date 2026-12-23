import type { NavLink } from "../types";

export const NAV_LINKS: NavLink[] = [
    { href: "/", label: "はじめに", isActive: true },
    { href: "/projects", label: "制作物", isActive: true },
    { href: "/posts", label: "ブログ", isActive: true },
    { href: "/cv", label: "経歴", isActive: true },
    { href: "/tags", label: "タグ", isActive: true },
    { href: "/publications", label: "論文", isActive: false },
    { href: "/talks", label: "発表", isActive: false },
    { href: "/teaching", label: "担当授業", isActive: false },
];

import {
  BarChart3,
  BookOpenCheck,
  MessageSquare,
  Settings,
  Users,
  UserRound,
  FileText,
  LayoutDashboard,
} from "lucide-react";

import type { Role } from "@/domain/models/common";

export type NavItem = {
  label: string;
  href: string;
  roles: Role[];
  icon: typeof LayoutDashboard;
};

export const navItems: NavItem[] = [
  {
    label: "Главная",
    href: "/dashboard",
    roles: ["curator", "supervisor"],
    icon: LayoutDashboard,
  },
  {
    label: "Участники",
    href: "/participants",
    roles: ["curator", "supervisor"],
    icon: Users,
  },
  {
    label: "Домашние задания",
    href: "/assignments",
    roles: ["curator", "supervisor"],
    icon: BookOpenCheck,
  },
  {
    label: "Отчеты",
    href: "/reports",
    roles: ["curator", "supervisor"],
    icon: FileText,
  },
  {
    label: "Команда",
    href: "/team",
    roles: ["supervisor"],
    icon: BarChart3,
  },
  {
    label: "Чат",
    href: "/chat",
    roles: ["curator", "supervisor"],
    icon: MessageSquare,
  },
  {
    label: "Профиль",
    href: "/profile",
    roles: ["curator", "supervisor"],
    icon: UserRound,
  },
  {
    label: "Настройки",
    href: "/settings",
    roles: ["curator", "supervisor"],
    icon: Settings,
  },
];

import type { Role } from "@/domain/models/common";

export type User = {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  avatarUrl?: string;
  createdAt: string;
  lastActiveAt: string;
};

export type WorkingHours = {
  timezone: string;
  weekdays: string[];
  start: string;
  end: string;
};

export type NotificationSettings = {
  digest: boolean;
  chat: boolean;
  escalations: boolean;
  reports: boolean;
};

export type CuratorProfile = {
  userId: string;
  phone?: string;
  workingHours: WorkingHours;
  cohortIds: string[];
  notificationSettings: NotificationSettings;
  activityStats: {
    contactsThisWeek: number;
    averageResponseHours: number;
    reportsSubmitted: number;
  };
};

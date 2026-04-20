import type { Role } from "@/domain/models/common";
import type { User } from "@/domain/models/user";
import { demoUserIds, mockUsers } from "@/mocks/seed";

export function getDemoUser(role: Role = "supervisor"): User {
  const userId = role === "supervisor" ? demoUserIds.supervisor : demoUserIds.curatorA;
  const user = mockUsers.find((item) => item.id === userId);

  if (!user) {
    throw new Error("Demo user is missing");
  }

  return user;
}

export function getServerActor(): User {
  return getDemoUser("curator");
}

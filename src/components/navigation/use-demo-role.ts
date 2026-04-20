"use client";

import { useCallback, useEffect, useState } from "react";

import type { Role } from "@/domain/models/common";

const storageKey = "curatorshub-demo-role";

function normalizeRole(value: string | null): Role | null {
  if (value === "curator" || value === "supervisor") {
    return value;
  }

  return null;
}

export function useDemoRole() {
  const [role, setRoleState] = useState<Role>("supervisor");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryRole = normalizeRole(params.get("role"));
    const savedRole = normalizeRole(window.localStorage.getItem(storageKey));
    const nextRole = queryRole ?? savedRole ?? "supervisor";

    setRoleState(nextRole);
    window.localStorage.setItem(storageKey, nextRole);
  }, []);

  const setRole = useCallback((nextRole: Role) => {
    setRoleState(nextRole);
    window.localStorage.setItem(storageKey, nextRole);
  }, []);

  const withRole = useCallback(
    (href: string) => {
      const separator = href.includes("?") ? "&" : "?";
      return `${href}${separator}role=${role}`;
    },
    [role],
  );

  return {
    role,
    setRole,
    withRole,
  };
}

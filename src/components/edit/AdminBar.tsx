"use client";

import Link from "next/link";
import { useAdminMode } from "@/components/edit/AdminModeContext";

export function AdminBar() {
  const { ready, isAdmin, email, signOut } = useAdminMode();
  if (!ready || !isAdmin) return null;

  return (
    <div className="admin-bar" role="region" aria-label="Edit mode">
      <span className="admin-bar-mode">
        <i aria-hidden="true" />
        Edit mode
      </span>
      {email ? <span className="admin-bar-email">{email}</span> : null}
      <span className="admin-bar-hint">Use the Edit / Add buttons on each page</span>
      <span className="admin-bar-actions">
        <Link href="/admin" className="admin-bar-btn">
          Dashboard
        </Link>
        <button type="button" className="admin-bar-btn admin-bar-btn-quiet" onClick={() => void signOut()}>
          Sign out
        </button>
      </span>
    </div>
  );
}

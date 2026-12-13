"use client";

import { CrudAdmin } from "@/components/admin/CrudAdmin";

export default function DomainsAdminPage() {
  return (
    <CrudAdmin
      table="domains"
      title="Fields of experience"
      labelKey="title"
      orderColumn="sort_order"
      fields={[
        { key: "title", label: "Field", kind: "text" },
        { key: "summary", label: "One-line summary", kind: "textarea", rows: 3 },
        { key: "highlights", label: "Highlights", kind: "list", hint: "Comma separated, like First mile, Middle mile, Last mile." },
        { key: "sort_order", label: "Order", kind: "number" },
        { key: "published", label: "Published", kind: "checkbox" },
      ]}
      blank={() => ({
        title: "",
        summary: "",
        highlights: [],
        sort_order: 0,
        published: false,
      })}
    />
  );
}

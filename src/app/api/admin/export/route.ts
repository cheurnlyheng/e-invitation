import { requireAdmin } from "@/server/auth";
import { guard, json } from "@/server/http";
import { getStore } from "@/server/store";

// Quote every cell, and defuse spreadsheet formulas (=, +, -, @) in guest-typed text.
const cell = (v: string | number | boolean) => {
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};
const line = (cols: (string | number | boolean)[]) => cols.map(cell).join(",");

/** Wishes CSV in UTF-8 with BOM so Excel shows Khmer. */
export function GET(req: Request) {
  return guard(async () => {
    const denied = await requireAdmin(req);
    if (denied) return denied;

    if (new URL(req.url).searchParams.get("type") !== "wishes") return json({ error: "invalid" }, 400);

    const list = await getStore().listWishes({ includeHidden: true });
    const rows = [line(["Name", "Message", "Hidden", "Sent at"]), ...list.map((w) => line([w.name, w.message, w.hidden ? "yes" : "no", w.createdAt]))];

    return new Response("﻿" + rows.join("\r\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="wishes.csv"',
        "Cache-Control": "no-store",
      },
    });
  });
}

import { requireAdmin } from "@/server/auth";
import { guard, json } from "@/server/http";
import { getStore } from "@/server/store";

/** Everything the dashboard shows, in one request. */
export function GET(req: Request) {
  return guard(async () => {
    const denied = await requireAdmin(req);
    if (denied) return denied;

    const store = getStore();
    const [wishes, stats] = await Promise.all([store.listWishes({ includeHidden: true }), store.stats()]);
    return json({ wishes, stats });
  });
}

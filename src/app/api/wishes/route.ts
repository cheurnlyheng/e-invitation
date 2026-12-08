import { featuredWishIds } from "@/config/guestbook";
import { guard, json, rateLimited, readJson, str } from "@/server/http";
import { getStore } from "@/server/store";

/** Only the selected wishes appear on the public invitation. */
export function GET() {
  return guard(async () => {
    const wishes = await getStore().listWishes();
    const byId = new Map(wishes.map((wish) => [wish.id, wish]));
    return json({ wishes: featuredWishIds.flatMap((id) => {
      const wish = byId.get(id);
      return wish ? [{ id, name: wish.name, message: wish.message, createdAt: wish.createdAt }] : [];
    }) });
  });
}

export function POST(req: Request) {
  return guard(async () => {
    if (rateLimited(req, "wish", 6)) return json({ error: "too_many_requests" }, 429);
    const body = await readJson(req);
    const name = str(body?.name, 60);
    const message = str(body?.message, 400);
    if (!name || !message) return json({ error: "invalid" }, 400);

    const wish = await getStore().addWish({ name, message });
    return json({ ok: true, wish: { id: wish.id, name: wish.name, message: wish.message, createdAt: wish.createdAt } }, 201);
  });
}

import { featuredWishIds } from "@/config/guestbook";
import { guard, json, rateLimited, readJson, str } from "@/server/http";
import { getStore } from "@/server/store";

/** Featured wishes lead the list, followed by the other approved wishes. */
export function GET() {
  return guard(async () => {
    const wishes = await getStore().listWishes();
    const byId = new Map(wishes.map((wish) => [wish.id, wish]));
    const featured = featuredWishIds.flatMap((id) => {
      const wish = byId.get(id);
      return wish ? [wish] : [];
    });
    const approved = wishes.filter(({ id }) => !featuredWishIds.includes(id));
    return json({ wishes: [...featured, ...approved].map(({ id, name, message, createdAt }) => ({ id, name, message, createdAt })) });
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

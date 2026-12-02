// Cloudflare Pages Function: POST /api/order -> stores the order in D1 (binding name: DB).
export async function onRequestPost({ request, env }) {
  const o = await request.json();
  if (!o || !/^[6-9]\d{9}$/.test(o.phone || "") || !o.name || !o.address) return new Response("bad request", { status: 400 });
  await env.DB.prepare("INSERT INTO orders (name,phone,address,city,pincode,video,items,total,created_at) VALUES (?,?,?,?,?,?,?,?,?)")
    .bind(o.name, o.phone, o.address, o.city, o.pincode, o.video ? 1 : 0, JSON.stringify(o.items), o.total, o.at).run();
  return Response.json({ ok: true });
}

export async function onRequestGet(context) {
  try {
    const { results } = await context.env.DB
      .prepare(`
        SELECT id, name, category, description,
               price_cents, quantity, image_url
        FROM products
        WHERE active = 1
        ORDER BY id DESC
      `)
      .all();

    return Response.json(results, {
      headers: { "Cache-Control": "no-store" }
    });
  } catch (error) {
    return Response.json(
      { error: "Unable to load products" },
      { status: 500 }
    );
  }
}

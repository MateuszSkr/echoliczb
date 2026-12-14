export async function onRequest(context) {
  const url = new URL(context.request.url);
  // Usuwamy prefix "/r2/"
  const filePath = decodeURIComponent(url.pathname.replace("/api/r2/", ""));

  try {
    // Pobieramy plik z R2
    const object = await context.env.R2_BUCKET.get(filePath);

    return new Response(object.body, {
      headers: {
        "Content-Type":
          object.httpMetadata?.contentType || "application/octet-stream",
        "Cache-Control": "public, max-age=604800",
      },
    });
  } catch {
    return new Response("Error fetching file", { status: 500 });
  }
}

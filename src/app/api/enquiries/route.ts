export async function POST(request: Request) {
  const cmsUrl = process.env.CMS_API_URL?.replace(/\/$/, '');
  const unavailable = () => Response.json(
    { error: 'We could not save your enquiry. Please try again.' },
    { status: 503 },
  );

  if (!cmsUrl) return unavailable();

  const body = await request.text();
  if (body.length > 16_384) {
    return Response.json({ error: 'Your enquiry is too long.' }, { status: 413 });
  }

  try {
    const result = await fetch(`${cmsUrl}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      signal: AbortSignal.timeout(8_000),
    });
    if (result.status === 201) return Response.json({ ok: true }, { status: 201 });
    if (result.status === 400) {
      return Response.json(
        { error: 'Please check your enquiry details and try again.' },
        { status: 400 },
      );
    }
    return unavailable();
  } catch {
    return unavailable();
  }
}

export function GET(request: Request): Response {
  const url = new URL(request.url);
  const rawQuery = url.searchParams.get('q');
  const query = rawQuery?.trim() ?? '';

  if (
    query.length < 2 ||
    query.length > 80 ||
    /[\u0000-\u001f\u007f]/.test(query)
  ) {
    return new Response(JSON.stringify({ error: 'Invalid query.' }), {
      status: 400,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  const result = { query, matches: ['Local example result'] };
  return new Response(JSON.stringify(result), {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

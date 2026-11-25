// Lists trip feedback for the NowNow team.
// Requires the ADMIN_TOKEN secret:  npx wrangler pages secret put ADMIN_TOKEN
// Call with header  Authorization: Bearer <ADMIN_TOKEN>
// Add ?format=csv to download a spreadsheet, and ?trip=... to filter by trip.
export async function onRequestGet({ request, env }) {
  const auth = request.headers.get('Authorization') || '';
  if (!env.ADMIN_TOKEN || auth !== `Bearer ${env.ADMIN_TOKEN}`) {
    return new Response(JSON.stringify({ success: false, error: 'Not authorised' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const url = new URL(request.url);
  const trip = url.searchParams.get('trip');
  const stmt = trip
    ? env.DB.prepare('SELECT * FROM trip_feedback WHERE trip = ? ORDER BY created_at DESC').bind(trip)
    : env.DB.prepare('SELECT * FROM trip_feedback ORDER BY created_at DESC');
  const { results } = await stmt.all();

  if (url.searchParams.get('format') === 'csv') {
    const cols = ['created_at', 'trip', 'name', 'contact', 'overall', 'value_for_money', 'recommend', 'best_moment', 'improve', 'testimonial_consent', 'answers'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = [cols.join(','), ...results.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="nownow-trip-feedback.csv"',
      },
    });
  }

  const avg = (k) => {
    const v = results.map((r) => r[k]).filter((x) => x !== null);
    return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10 : null;
  };
  return new Response(
    JSON.stringify({
      success: true,
      summary: { responses: results.length, overall: avg('overall'), valueForMoney: avg('value_for_money'), recommend: avg('recommend') },
      data: results,
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );
}

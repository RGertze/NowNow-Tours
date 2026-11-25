// Saves trip feedback from the /feedback page into the D1 table trip_feedback.
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const clampInt = (v, min, max) => {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
};
const text = (v, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ success: false, error: 'Invalid form data.' }, 400);
  }

  // Honeypot: real people never fill this hidden field.
  if (data.website) return json({ success: true });

  const trip = text(data.trip, 200);
  if (!trip) return json({ success: false, error: 'Please choose the trip you were on.' }, 400);

  const answersJson = JSON.stringify(data);
  if (answersJson.length > 20000) return json({ success: false, error: 'The form is too long to save.' }, 400);

  const consent = ['yes_named', 'yes_anonymous', 'no'].includes(data.testimonialConsent)
    ? data.testimonialConsent
    : 'no';

  try {
    // Creates the table on first use, so the form works even before the migration is run.
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS trip_feedback (
        id INTEGER PRIMARY KEY AUTOINCREMENT, trip TEXT NOT NULL, name TEXT, contact TEXT,
        overall INTEGER, value_for_money INTEGER, recommend INTEGER, best_moment TEXT, improve TEXT,
        testimonial_consent TEXT, answers TEXT NOT NULL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`
    ).run();
    await env.DB.prepare(
      `INSERT INTO trip_feedback
        (trip, name, contact, overall, value_for_money, recommend, best_moment, improve, testimonial_consent, answers)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        trip,
        text(data.name, 120) || null,
        text(data.contact, 160) || null,
        clampInt(data.ratings?.overall, 1, 5),
        clampInt(data.ratings?.value, 1, 5),
        clampInt(data.recommend, 0, 10),
        text(data.bestMoment) || null,
        text(data.improve) || null,
        consent,
        answersJson
      )
      .run();
    return json({ success: true });
  } catch (error) {
    console.error('Feedback save error:', error);
    return json({ success: false, error: 'Your feedback could not be saved. Please try again.' }, 500);
  }
}

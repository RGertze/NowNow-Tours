// Public API endpoint for traveler feedback submissions

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const data = await request.json();

    if (!data.name || !data.favourite_experience) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Name and favourite experience are required'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const anonymous = data.sharing_permission === 'anonymous';

    const stmt = env.DB.prepare(`
      INSERT INTO testimonials (
        name, location, destination, travel_date, trip_type,
        overall_rating, travel_planning_rating, accommodation_rating,
        transport_rating, activities_rating, staff_rating, responsiveness_rating,
        favourite_experience, improvement_feedback, additional_feedback,
        sharing_permission, anonymous, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    `);

    await stmt.bind(
      data.name,
      data.location || null,
      data.destination || null,
      data.travel_date || null,
      data.trip_type || null,
      data.overall_rating || null,
      data.travel_planning_rating || null,
      data.accommodation_rating || null,
      data.transport_rating || null,
      data.activities_rating || null,
      data.staff_rating || null,
      data.responsiveness_rating || null,
      data.favourite_experience,
      data.improvement_feedback || null,
      data.additional_feedback || null,
      data.sharing_permission || 'anonymous',
      anonymous ? 1 : 0
    ).run();

    return new Response(JSON.stringify({
      success: true,
      message: "Thank you for sharing your experience! We'll review it before it appears on the site."
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    });

  } catch (error) {
    console.error('Testimonial submission error:', error);
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to submit feedback. Please try again.'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// Public: list approved testimonials for display on the site
export async function onRequestGet(context) {
  const { env } = context;

  try {
    const stmt = env.DB.prepare(`
      SELECT id, name, location, destination, travel_date, overall_rating,
             favourite_experience, anonymous, submitted_at
      FROM testimonials
      WHERE status = 'approved'
      ORDER BY submitted_at DESC
      LIMIT 20
    `);
    const results = await stmt.all();

    return new Response(JSON.stringify({
      success: true,
      testimonials: results.results
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    });
  } catch (error) {
    console.error('Testimonial fetch error:', error);
    return new Response(JSON.stringify({ success: false, testimonials: [] }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
}

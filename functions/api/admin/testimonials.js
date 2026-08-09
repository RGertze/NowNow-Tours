// Admin API endpoint for reviewing and approving traveler feedback
export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return new Response(JSON.stringify({
      success: false,
      error: 'Authentication required'
    }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const status = url.searchParams.get('status');
    let whereClause = '';
    let params = [];

    if (status) {
      whereClause = 'WHERE status = ?';
      params.push(status);
    }

    const stmt = env.DB.prepare(`
      SELECT * FROM testimonials
      ${whereClause}
      ORDER BY submitted_at DESC
    `);
    const results = await stmt.bind(...params).all();

    return new Response(JSON.stringify({
      success: true,
      data: { testimonials: results.results }
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    });
  } catch (error) {
    console.error('Admin testimonials API error:', error);
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to fetch testimonials'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// Approve / reject a submitted testimonial
export async function onRequestPatch(context) {
  const { request, env } = context;

  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return new Response(JSON.stringify({
      success: false,
      error: 'Authentication required'
    }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const { testimonialId, status } = await request.json();

    if (!testimonialId || !status) {
      return new Response(JSON.stringify({
        success: false,
        error: 'testimonialId and status are required'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const validStatuses = ['pending', 'approved', 'rejected'];
    if (!validStatuses.includes(status)) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Invalid status value'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const stmt = env.DB.prepare(`UPDATE testimonials SET status = ? WHERE id = ?`);
    const result = await stmt.bind(status, testimonialId).run();

    if (result.changes === 0) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Testimonial not found'
      }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({
      success: true,
      message: 'Testimonial status updated successfully'
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    });
  } catch (error) {
    console.error('Admin testimonial update error:', error);
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to update testimonial status'
    }), {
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
      'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  });
}

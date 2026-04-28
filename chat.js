// Netlify Function: DeepSeek API proxy
// 前端发 POST 请求到 /.netlify/functions/chat
// APi Key 存在 Netlify 环境变量 DEEPSEEK_API_KEY 中

exports.handler = async function(event, context) {
  // 只接受 POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) {
    return { statusCode: 500, body: JSON.stringify({ error: 'API key not configured' }) };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch (e) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  const { system, user } = body;
  if (!system || !user) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Missing system or user field' }) };
  }

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + key
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user }
        ],
        temperature: 0.8,
        max_tokens: 3000
      })
    });

    const data = await response.json();

    if (data.choices && data.choices[0]) {
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: data.choices[0].message.content })
      };
    }

    return {
      statusCode: 500,
      body: JSON.stringify({ error: data.error ? data.error.message : 'Unknown API error' })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};

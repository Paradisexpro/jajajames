export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: { message: 'ยังไม่ได้ตั้งค่า GEMINI_API_KEY ใน Vercel Environment Variables' } });
  }

  const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
  let lastData = null;
  let lastStatus = 500;

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });

    const data = await response.json().catch(() => ({}));
    if (response.ok) {
      return res.status(200).json(data);
    }

    lastData = data;
    lastStatus = response.status;
    if (response.status !== 404 && response.status !== 400) break;
  }

  return res.status(lastStatus).json(lastData || { error: { message: 'เรียกใช้งาน Gemini API ไม่สำเร็จ' } });
}

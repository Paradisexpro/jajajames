# jajajames - สมาคมดิสแดงไทยแลนด์

เว็บแชทบอทเพื่อนคุยสายกวนประจำสมาคมดิสแดงไทยแลนด์ พร้อมระบบซ่อน API Key ผ่าน Vercel Serverless Function

## วิธี Deploy ขึ้น GitHub & Vercel
1. กด **Cancel** ในหน้าต่างแจ้งเตือน Secret scanning บน GitHub (หากยังเปิดค้างอยู่)
2. นำไฟล์ทั้งหมดในโฟลเดอร์นี้ (`index.html`, `vercel.json`, `api/chat.js`) อัปโหลดขึ้น GitHub Repository ของคุณ
3. สร้าง API Key ใหม่ที่ https://aistudio.google.com/apikey (รหัสต้องขึ้นต้นด้วย `AIzaSy...`)
4. เข้าไปที่โปรเจกต์บน Vercel -> **Settings** -> **Environment Variables**
   - **Name**: `GEMINI_API_KEY`
   - **Value**: วางรหัสคีย์ `AIzaSy...` ของคุณ
   - กด **Save**
5. ไปที่แท็บ **Deployments** แล้วกด **Redeploy** 1 ครั้งก็ใช้งานได้ทันที!

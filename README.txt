====================================================
Smart Farm Web Dashboard (Blynk Cloud Integration)
====================================================
โครงสร้างไฟล์:
- index.html      : หน้าแรกสำหรับเข้าสู่ระบบ (Login)
- dashbord.html   : หน้าแดชบอร์ดแสดงสถานะ LED(V3), ปั๊มน้ำ(V0), Temp1(V1), Humidity(V2)
- config.js       : ไฟล์แยกสำหรับตั้งค่า Blynk Auth Token, Virtual Pins และบัญชีผู้ใช้
- assets/style.css: ไฟล์ตกแต่งธีม Smart Farm สีเขียวพร้อมอนิเมชันภูเขา บ้าน ต้นไม้ ลำธาร พระอาทิตย์
- assets/auth.js  : ไฟล์จัดการ Session และ Cookie (หมดอายุแล้วส่งกลับหน้า index.html)

วิธีติดตั้งและใช้งาน:
1. แตกไฟล์ smart-farm.zip ลงในโฟลเดอร์เว็บไซต์ของคุณ
2. เปิดไฟล์ config.js ด้วย Notepad หรือ VS Code
3. เปลี่ยนค่า DEVICE_TOKEN จาก "YOUR_DEVICE_TOKEN_HERE" เป็น Auth Token ของอุปกรณ์จาก Blynk Cloud
4. เปิดไฟล์ index.html บนเว็บเบราว์เซอร์ (แนะนำให้เปิดผ่าน Live Server หรือเว็บโฮสติ้งเพื่อให้ทำงานร่วมกับ Cookie ได้สมบูรณ์)
5. บัญชีเข้าสู่ระบบเริ่มต้น:
   - Username: admin
   - Password: password123

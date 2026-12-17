/**
 * ไฟล์ตั้งค่าระบบและ API Key (แยกออกจากไฟล์หลักเพื่อความปลอดภัยและสะดวกในการแก้ไข)
 * หมายเหตุ: กรุณาเปลี่ยน device_token ด้านล่างเป็น Auth Token จาก Blynk Cloud ของคุณ
 */
window.FARM_CONFIG = {
    // ข้อมูล Template จาก Blynk
    BLYNK_TEMPLATE_ID: "TMPL6ArRQ2elw",
    BLYNK_TEMPLATE_NAME: "New Template",

    // เซิร์ฟเวอร์ Blynk (สิงคโปร์ sgp1)
    BLYNK_SERVER: "https://sgp1.blynk.cloud/external/api",

    // นำ Auth Token ของอุปกรณ์จาก Blynk มาใส่ที่นี่ (แทนที่ YOUR_DEVICE_TOKEN_HERE)
    DEVICE_TOKEN: "YOUR_DEVICE_TOKEN_HERE",

    // การกำหนด Virtual Pins
    PINS: {
        PUMP_LED: "V0",   // LED แสดงสถานะการเปิด-ปิดปั๊มน้ำ
        TEMP: "V1",       // Temp1 อุณหภูมิ (°C)
        HUMIDITY: "V2",   // Humidity ความชื้น (%)
        LIGHT_LED: "V3"   // LED แสดงสถานะเปิด-ปิดไฟ/ระบบทั่วไป
    },

    // ความถี่ในการอัปเดตข้อมูลอัตโนมัติ (มิลลิวินาที) 3000 = 3 วินาที
    REFRESH_INTERVAL_MS: 3000,

    // อายุของ Session / Cookie (นาที) 30 = 30 นาที
    SESSION_TIMEOUT_MINUTES: 30,

    // บัญชีผู้ใช้งานสำหรับเข้าสู่ระบบ (สามารถเพิ่มหรือแก้ไขได้)
    USERS: [
        { username: "admin", password: "password123", displayName: "ผู้ดูแลฟาร์ม" },
        { username: "farm01", password: "1234", displayName: "เจ้าหน้าที่ภาคสนาม" }
    ]
};

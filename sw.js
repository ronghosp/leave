/* v2.2.0 service worker สำหรับติดตั้งเป็นแอป — ไม่เก็บ cache (ข้อมูลวันลาต้องสดเสมอ และอัปเดตเวอร์ชันได้ทันที) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

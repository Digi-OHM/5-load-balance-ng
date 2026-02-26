# โปรเจกต์ Load Balance Angular SSR

โปรเจกต์นี้เป็นตัวอย่างการรันหลาย Angular SSR (Server-Side Rendering) ด้วย Docker และ Docker Compose เพื่อทำ load balancing สำหรับสภาพแวดล้อมการพัฒนาและ production

---

## Project Properties

- **Angular**: 20.3.7
- **Node.js**: 22.12.0

---

- `Dockerfile`: Multi-stage Dockerfile สำหรับ build Angular SSR และสร้าง production image ขนาดเล็ก
- `docker-compose.yml`: กำหนดสอง instance ของ Angular SSR (`load-balance-ng-1` และ `load-balance-ng-2`) บน port ต่างกันสำหรับ load balancing
- `ng-docker-restart.bat`: สคริปต์ Windows สำหรับ rebuild, restart container, ตรวจสอบ IP และแสดง URL สำหรับทดสอบ
- `.env`: ไฟล์ตั้งค่าสภาพแวดล้อมของโปรเจกต์

---

## การตั้งค่าสภาพแวดล้อม (`.env`)

สร้างหรือแก้ไขไฟล์ `.env` ที่ root ของโปรเจกต์:

```env
TAG=0.0.1
# profile สามารถเลือก: local, prod
ENV_PROFILE=prod
```

- `TAG`: Docker image tag
- `ENV_PROFILE`: โปรไฟล์ build ของ Angular (`local` หรือ `prod`) ที่ใช้ในการ build SSR

> Docker Compose จะอ่านไฟล์ `.env` อัตโนมัติ เพื่อใช้ build และ run container ตาม configuration

---

## การใช้งาน Docker

### 1. Build และรัน containers

รันสคริปต์ batch เพื่อหยุด container เดิม, rebuild และเริ่ม container ใหม่:

```bat
./ng-docker-restart.bat
```

สคริปต์นี้จะทำงานดังนี้:

1. หยุดและลบ container, network, และ volume เดิม
2. Build Angular SSR production image
3. เริ่มสอง instance ของ Angular SSR (`load-balance-ng-1` บน port 4001 และ `load-balance-ng-2` บน port 4002)
4. ตรวจสอบ IP ของเครื่องและแสดง URL สำหรับทดสอบ

### 2. การเข้าถึง Angular SSR instance

หลังจากรันสคริปต์แล้ว เปิดเบราว์เซอร์และเข้าทดสอบได้ที่:

- Instance 1: `http://<YOUR_IP>:4001`
- Instance 2: `http://<YOUR_IP>:4002`
- (ถ้ามี load balancing proxy): `http://load-balance-dev.local:8080`

---

<details>
<summary><strong>Route Flicker (SSR + localStorage)</strong></summary>

ปัญหา route flicker เกิดขึ้นตอนใช้ SSR เพราะสถานะระหว่าง server และ browser ไม่ตรงกันในช่วง hydration

สาเหตุหลักในโปรเจกต์นี้คือ  
server ไม่สามารถอ่าน localStorage ได้ ทำให้ตอน render ครั้งแรก SSR ไม่รู้สถานะ login ของผู้ใช้ แต่หลังจากหน้าเว็บโหลดใน browser แล้ว JavaScript สามารถอ่าน token จาก localStorage ได้จริง จึงมีการ redirect route ใหม่ ส่งผลให้หน้าเว็บเกิดการเด้งหรือเปลี่ยน route ชั่วคราว (flicker)

**สรุปสั้น ๆ**

- SSR ไม่สามารถเข้าถึง localStorage
- สถานะ auth ระหว่าง server กับ client ไม่ตรงกัน
- หลัง hydration router ประเมินใหม่
- เกิดการ redirect และทำให้ route flicker

</details>

## หมายเหตุ

- ต้องให้ Docker Desktop รันอยู่บน Windows
- สคริปต์ batch เป็นแบบ Windows; Linux/Mac ต้องปรับเป็น shell script
- ใช้ Node.js 22 และ npm 10 เพื่อให้ตรงกับ environment ใน Docker image
- เหมาะสำหรับพัฒนาและทดสอบ Angular SSR หลาย instance

---

# IGENCO

## โฟลเดอร์หลัก

- `frontend/` — หน้าบ้าน Nuxt, หน้าเว็บ, คอมโพเนนต์ และรูปภาพ
- `backend/` — Strapi, API, โครงสร้าง CMS และการตั้งค่าการเชื่อมต่อ PostgreSQL
- `data/` — ข้อมูลตั้งต้น, รายการโลโก้ และชนิดข้อมูลที่ใช้ร่วมกัน

ข้อมูลที่แก้ผ่าน Strapi อยู่ใน Docker volume `postgres-data` วิธีแก้ข้อมูลชุดนั้นคือผ่าน Content Manager

## เปิดระบบด้วย Docker

ครั้งแรก สร้างไฟล์ `.env` จาก `.env.example` แล้วใส่ค่าลับแบบสุ่มแยกกันทุกตัว
`APP_KEYS` ใช้ค่าสุ่มสองค่าคั่นด้วยจุลภาค เก็บไฟล์ `.env` ชุดเดิมไว้สำหรับ PostgreSQL volume เดิม

```powershell
docker compose up -d --build
docker compose ps
```

- เว็บ Nuxt อยู่ที่ http://localhost:3002
- แผงจัดการ Strapi อยู่ที่ http://localhost:1337/admin เปิดครั้งแรกเพื่อสร้างบัญชีผู้ดูแล
- PostgreSQL 17 อยู่ในเครือข่าย Compose และเก็บข้อมูลใน volume `postgres-data`
- เปลี่ยนพอร์ตเว็บหรือ CMS ได้ด้วย `WEB_PORT` และ `CMS_PORT` ใน `.env`

ใน Strapi เปิด **Content Manager** เพื่อแก้ **Product**, **News post** หรือ **Case study**
จากนั้นกด **Publish** เพื่อให้ข้อมูลผ่าน API ได้ เนื้อหาเริ่มต้นมาจากข้อมูลเดิมของเว็บ
ข่าวใช้ `displayDate` เป็นวันที่ที่แสดง ส่วน `publishedAt` ใช้โดย Strapi
ช่องรูปในเนื้อหาใช้ path ของเว็บเดิมหรือ URL ที่ผู้เข้าชมเปิดได้

API อ่านข้อมูลที่เผยแพร่ผ่าน `/api/products`, `/api/posts` และ `/api/case-studies` บน Strapi
Nuxt อ่านผ่าน `/api/content/<collection>` บนโดเมนของเว็บเอง
ข้อมูลติดต่อ เมนู บางหน้าข้อมูลบริษัท และเนื้อหาหน้าเฉพาะผลิตภัณฑ์ยังจัดการผ่านโค้ด Nuxt

หยุดด้วย `docker compose stop` และเปิดอีกครั้งด้วย `docker compose up -d`

## จัดการข่าว

เปิด http://localhost:3002/admin เพื่อดูข่าวที่เผยแพร่และเข้าหน้าสร้างหรือแก้ข่าว
Strapi จะให้ลงชื่อเข้าใช้ก่อนแก้ไข เลือก **Save** เพื่อเก็บฉบับร่าง และ **Publish** เพื่อให้เว็บแสดงผล
หน้าแรก หน้ารวมข่าว และหน้ารายละเอียดข่าวตรวจข้อมูลที่เผยแพร่ทุก 3 วินาทีขณะที่แท็บมองเห็น
ถ้าเปิดแอดมิน Strapi ผ่าน URL อื่น ให้ตั้ง `CMS_ADMIN_URL` ใน `.env`

### ### จัดการข่าวและสินค้าใน igengo

เว็บใช้ Strapi ของโปรเจกต์นี้สำหรับข่าว สินค้า และกรณีศึกษา
เปิด http://localhost:3002/admin เพื่อเข้าสู่เมนูจัดการ หรือใช้ http://localhost:1337/admin โดยตรง
ใน Content Manager ให้เลือก News post หรือ Product จากนั้นแก้ชื่อ รูป หรือเนื้อหาแล้วกด Publish
ช่อง blocks ของข่าวและ detailBlocks ของสินค้าใช้ JSON array โดยลำดับใน array คือลำดับแสดงผล และ sortOrder ใช้จัดลำดับการ์ด

ไฟล์สื่อที่ย้ายมาอยู่ใน frontend/public/images/migrated
เมื่อ deploy หน้าบ้านนอก Docker ให้ตั้ง NUXT_STRAPI_INTERNAL_URL เป็น URL ของ Strapi ที่ระบบ deploy เข้าถึงได้
และตั้ง NUXT_PUBLIC_CMS_ADMIN_URL เป็น URL แอดมิน Strapi สำหรับผู้ดูแล
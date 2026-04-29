# 💎 LUMIRA - Premium E-commerce Ecosystem
> **Documentation v1.0** | Redefining modern lifestyle through curated excellence.

---

## 1. Project Overview
**Lumira** adalah platform e-commerce eksklusif yang dirancang untuk memberikan pengalaman berbelanja barang-barang premium dengan antarmuka yang minimalis, modern, dan fungsional. Fokus utama Lumira adalah pada *user experience* yang *seamless*, mulai dari kurasi produk hingga proses pembayaran yang aman.

### 🎯 Visi & Misi
- **Visi**: Menjadi ekosistem gaya hidup paling terpercaya di dunia untuk kebutuhan esensial premium.
- **Misi**: Memberdayakan individu melalui produk fidelitas tinggi dan transparansi radikal dalam setiap transaksi.

---

## 2. Fitur Utama (Core Features)

### 🎨 Premium Landing Page
- Animasi interaktif menggunakan **AOS (Animate On Scroll)**.
- **Mesh Gradient Aesthetics** untuk kesan mewah dan modern.
- **Bento Grid Features**: Menampilkan keunggulan layanan secara visual.
- **FAQ Interaktif**: Memudahkan pengguna mendapatkan informasi dasar.

### 🛍️ Experience Belanja
- **Curated Catalog**: Daftar produk yang tertata rapi dengan filter kategori.
- **Dynamic Shopping Cart**: Pengelolaan item belanja secara real-time.
- **Professional Checkout**: Alur pengisian data pengiriman yang intuitif.

### 💳 Payment & Security
- **Midtrans Snap Integration (Sandbox)**: Simulasi pembayaran nyata menggunakan gateway Midtrans.
- **Verified Receipts**: Sistem kuitansi digital otomatis setelah transaksi berhasil untuk transparansi penuh.

### 👤 Management & Dashboard
- **User Profile**: Pengelolaan data pribadi dan alamat pengiriman.
- **Purchase History**: Pelacakan status pesanan secara detail.
- **Admin Suite**: Dashboard khusus untuk mengelola user, produk, dan memantau notifikasi sistem.

---

## 3. Tech Stack (Teknologi yang Digunakan)

### Frontend (Modern Client-Side)
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS 4.0 & Vanilla CSS
- **Animation**: AOS, GSAP/Anime.js
- **Icons**: React Icons / Lucide
- **Notifications**: SweetAlert2 (Swal)
- **Networking**: Axios

### Backend (Robust Server-Side)
- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Sequelize
- **Database**: MySQL / PostgreSQL
- **Security**: JWT (JSON Web Token) & Bcrypt password hashing
- **Geospatial**: Indoregion (Database Wilayah Indonesia)

---

## 4. Arsitektur Folder

```text
BNSP_UJIKOM/
├── frontend/           # Aplikasi React
│   ├── src/
│   │   ├── components/ # Komponen UI Reusable
│   │   ├── pages/      # Halaman utama (Landing, Login, Dashboard)
│   │   ├── utils/      # Helper functions & API Config
│   │   └── assets/     # Images, Logos, Global Styles
├── backend/            # Server Node.js
│   ├── src/
│   │   ├── api/        # Controller, Route, Service (Modular)
│   │   ├── models/     # Sequelize Database Models
│   │   ├── migrations/ # Database Schema Versions
│   │   └── config/     # Database Connection Config
```

---

## 5. Kredensial Demo (Demo Accounts)
Untuk keperluan pengujian, gunakan akun berikut:
- **Admin Account**: `admin@gmail.com` / `admin`
- **User Account**: `user@gmail.com` / `user`

---

## 6. Rencana Pengembangan (Roadmap)
1. [ ] **Fase 1**: Finalisasi Integrasi API untuk Login & Register.
2. [ ] **Fase 2**: Implementasi Seeder data wilayah (Indoregion) ke database.
3. [ ] **Fase 3**: Integrasi sistem notifikasi email untuk kuitansi pembayaran.
4. [ ] **Fase 4**: Optimasi performa dan *Production Build*.

---
*© 2026 Lumira Ecosystem. All rights reserved.*

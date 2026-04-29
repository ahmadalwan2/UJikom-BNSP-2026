<<<<<<< HEAD
# Lumira E-Commerce 💎
**Editorial Luxury & Minimalist Shopping Experience**

Lumira adalah platform e-commerce premium yang menggabungkan desain minimalis dengan fungsionalitas manajemen toko yang kuat. Proyek ini dibangun untuk memenuhi standar Uji Kompetensi (UJIKOM) dengan fokus pada kebersihan kode dan antarmuka pengguna yang modern.

---

## 🏗️ Arsitektur Proyek
Aplikasi ini menggunakan arsitektur **Client-Server** dengan pemisahan fungsionalitas yang jelas:
- **Frontend**: Single Page Application (SPA) menggunakan React.js.
- **Backend**: RESTful API menggunakan Express.js dan Sequelize ORM.
- **Database**: Relational Database menggunakan MySQL.

---

## 🚀 Teknologi Utama
| Komponen | Teknologi |
| :--- | :--- |
| **Framework Frontend** | React.js (Vite) |
| **Styling** | Vanilla CSS (Custom UI/UX Design) |
| **Runtime Backend** | Node.js |
| **Framework Backend** | Express.js |
| **Database ORM** | Sequelize |
| **Database** | MySQL |
| **Library Pendukung** | Axios, SweetAlert2, Lucide Icons, CORS |

---

## ✨ Fitur Utama & Modul

### 👤 Modul Autentikasi
- **Registrasi**: Pendaftaran akun baru dengan validasi email unik.
- **Login**: Autentikasi user/admin dengan pengecekan data di database.

### 🛡️ Dashboard Admin (Pusat Kendali)
- **User Management**: Memantau daftar pengguna, statistik bergabung, dan fitur hapus user.
- **Category Management**: Pengelolaan kategori produk (Tambah, Edit, Hapus).
- **Inventory (Product) Management**: Pengelolaan stok barang, harga, gambar, dan kategori secara dinamis.
- **Order Monitoring**: Memantau seluruh pesanan pelanggan dan memperbarui status pesanan.

### 🛒 Modul Pengguna
- **Landing Page**: UI Luxury dengan Hero Section dan fitur unggulan.
- **Katalog Produk**: (WIP) Menampilkan produk berdasarkan kategori.

---

## 📂 Struktur Folder
```text
BNSP_UJIKOM/
├── backend/                # Server & API
│   ├── src/
│   │   ├── api/            # Controller, Service, Router per modul
│   │   ├── config/         # Konfigurasi Database & Env
│   │   ├── models/         # Definisi Tabel (Sequelize)
│   │   ├── migrations/     # Skema Database
│   │   └── app.js          # Entry Point Server
│   └── .env                # Variabel Lingkungan
├── frontend/               # User Interface
│   ├── src/
│   │   ├── components/     # Komponen Reusable (Navbar, Sidebar)
│   │   ├── pages/          # Halaman Utama (Admin, User, Auth)
│   │   ├── utils/          # Axios Instance & Helper
│   │   └── App.jsx         # Routing & Main Component
└── README.md               # Dokumentasi Proyek
```

---

## 🛠️ Panduan Instalasi & Konfigurasi

### 1. Konfigurasi Database
Pastikan MySQL sudah berjalan dan buat database bernama `db_bnsp_ujikom`.

### 2. Setup Backend
```bash
cd backend
npm install
```
Edit file `.env` di folder backend:
```env
PORT=5000
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=db_bnsp_ujikom
DB_HOST=localhost
DB_DIALECT=mysql
```
Jalankan Migrasi & Seeder:
```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```
Jalankan Server: `npm run dev`

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 📡 API Endpoints (Ringkasan)
| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `/api/users/login` | Login user & admin |
| `POST` | `/api/users` | Registrasi user baru |
| `GET` | `/api/users` | Ambil semua user (Admin) |
| `DELETE` | `/api/users/:id` | Hapus user (Admin) |
| `GET` | `/api/products` | Ambil semua produk |
| `POST` | `/api/products` | Tambah produk baru |
| `GET` | `/api/orders` | Ambil semua pesanan |

---

## 🔑 Akun Demo
- **Admin**: `admin@lumira.com` | `password123`
- **User**: `user@gmail.com` | `password123`

---
*Dikembangkan oleh Lumira Dev Team. Proyek ini ditujukan untuk tujuan edukasi dan sertifikasi.*
=======
# UJikom-BNSP-2026
Projek UJikom BNSP Bertema E-commerce
>>>>>>> 1153a1cb52be9164935748e47b35fb54cb5c41ab

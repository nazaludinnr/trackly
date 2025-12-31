# Trackly - Project & Issue Tracking Tool

**Trackly** adalah aplikasi manajemen proyek dan pelacakan _issue_ sederhana yang dibangun menggunakan **Laravel 12 (API)** dan **Next.js**. Aplikasi ini dirancang untuk memisahkan hak akses antara **Manager** (pemilik proyek) dan **Engineer** (pelaksana tugas).

## Fitur Utama
- **Role Management**: Pemisahan logika antara Manager dan Engineer.
- **Project Tracking**: Filter data otomatis berdasarkan pemilik atau penugasan.
- **Work Logging**: Engineer dapat mencatat jam kerja pada setiap _issue_.
- **Secure API**: Menggunakan Laravel Sanctum untuk autentikasi.

---
## Persyaratan Sistem
- Docker & Docker Compose
- Git

---

## Instalasi & Persiapan
Ikuti langkah-langkah berikut untuk menjalankan aplikasi di lingkungan lokal Anda:
### 1. Clone Repositori

```
git clone https://github.com/username/trackly.git
cd trackly
```

### 2. Konfigurasi Environment
Salin file `.env.example` menjadi `.env` di folder backend dan sesuaikan konfigurasi database PostgreSQL jika diperlukan.

### 3. Menjalankan Docker
Jalankan container untuk aplikasi dan database:


```
docker-compose up -d --build
```

### 4. Database Migration & Seeding
Setelah container berjalan, lakukan migrasi database dan pengisian data awal (user & roles):


```
docker exec -it trackly-backend php artisan migrate --seed
```

---

## Akun Uji Coba (Testing)

Anda dapat menguji aplikasi menggunakan kredensial berikut:

|**Role**|**Email**|**Password**|
|---|---|---|
|**Manager**|`manager@gmail.com`|`password`|
|**Engineer**|`engineer@gmail.com`|`password`|

- **Manager**: Dapat  membuat issue, dan melihat semua data miliknya.
- **Engineer**: Hanya dapat melihat proyek yang ditugaskan dan memperbarui status issue.

---

## Teknologi yang Digunakan

- **Backend**: Laravel 12, PostgreSQL 15, Laravel Sanctum.
- **Frontend**: Next.js, Tailwind CSS, Lucide React Icons.
- **Deployment**: Docker & Docker Compose.
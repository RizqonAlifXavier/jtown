# Panduan Setup Penyimpanan Google Sheets + Google Apps Script

Website JTown Mall kini mendukung **Google Sheets + Google Drive (via Google Apps Script)** sebagai pengganti Supabase — **100% gratis, tidak pernah *pause/sleep***, dan tetap bisa dikelola melalui **Google Sheets langsung** maupun halaman **`/admin`** di website.

---

## Langkah 1 — Buat Google Sheets Baru
1. Buka [sheets.new](https://sheets.new) menggunakan akun Google tim JTown.
2. Beri nama spreadsheet, misalnya: **`JTown Mall CMS`**.

## Langkah 2 — Pasang Script Backend
1. Di Google Sheets, klik menu **Extensions → Apps Script**.
2. Hapus isi default di file `Code.gs`.
3. Copy-paste seluruh isi file **`google-apps-script/Code.gs`** dari project ini ke editor Apps Script, lalu klik **Save** (`Ctrl+S`).

## Langkah 3 — Buat Tab Sheet & Atur Login Admin
1. Di toolbar atas Apps Script, pilih fungsi **`setupInitialConfig`** lalu klik **Run**.
2. Saat muncul permintaan izin (*Authorization required*), klik **Review permissions → pilih akun Google → Advanced → Go to ... (unsafe) → Allow**.
   - Fungsi ini otomatis membuat 3 tab di Google Sheets: `events`, `promotions`, dan `news` beserta header kolomnya.
3. Buka **Project Settings** (ikon gerigi di kiri) → gulir ke **Script Properties** → klik **Edit script properties** dan ubah:
   - `ADMIN_EMAIL` → email login admin Anda (misal `admin@jtownmall.com`)
   - `ADMIN_PASSWORD` → kata sandi kuat pilihan Anda
   - `TOKEN_SECRET` → biarkan yang sudah otomatis terisi (acak & rahasia)

## Langkah 4 — Deploy sebagai Web App
1. Klik tombol **Deploy** (kanan atas) → **New deployment**.
2. Klik ikon gerigi di samping *Select type* → pilih **Web app**.
3. Isi pengaturan berikut:
   - **Description**: `JTown CMS API v1`
   - **Execute as**: **Me**
   - **Who has access**: **Anyone**
4. Klik **Deploy**, lalu salin **Web app URL** (yang berakhiran `/exec`).

> **Penting:** Jika suatu saat Anda mengedit kode di `Code.gs`, klik **Deploy → Manage deployments → ikon pensil → Version: New version → Deploy** agar URL tetap sama dan perubahan aktif.

## Langkah 5 — Hubungkan ke Website (Lokal & Vercel)
1. **Di komputer lokal**: tambahkan baris berikut ke file `.env`:
   ```env
   VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXXXXXX/exec
   ```
2. **Di Vercel Dashboard**: buka Project → **Settings → Environment Variables**, tambahkan `VITE_GOOGLE_SCRIPT_URL` dengan URL yang sama, lalu **Redeploy**.

---

## Cara Mengelola Data Setelah Terhubung

### 1. Melalui Halaman `/admin` (Seperti Biasa)
- Buka `/login`, masuk dengan `ADMIN_EMAIL` & `ADMIN_PASSWORD`.
- Klik **Reset to Default** sekali di tab *Events* untuk mengisi 7 event awal otomatis ke Google Sheets.
- Tambah/Edit/Hapus **Events**, **Promotions**, dan **News** seperti biasa.
- Upload gambar akan otomatis tersimpan di folder Google Drive **`JTown_Mall_Uploads`** dan langsung tampil di website.

### 2. Edit Langsung di Google Sheets (Seperti Excel)
Anda juga bisa mengedit baris secara langsung di spreadsheet:
- **Tab `events`**:
  - Kolom `endDate` wajib format **`YYYY-MM-DD`** (contoh `2026-12-31`).
    - Jika `endDate >= hari ini` → otomatis masuk tab **Upcoming**.
    - Jika `endDate < hari ini` → otomatis masuk tab **Highlights**.
  - Kolom `terms`: bisa ditulis sebagai JSON array (`["Gratis", "Usia 4-12 tahun"]`) **atau** dipisah tanda `|` (contoh: `Gratis | Usia 4-12 tahun | Alat disediakan`).
- **Tab `promotions`**: cukup isi `id`, `title`, dan `image` (URL gambar).
- **Tab `news`**: isi `id`, `title`, `content`, `image`, dan `date`.

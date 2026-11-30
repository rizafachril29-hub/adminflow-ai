# AdminFlow AI — Foundation v0.1.0

Fondasi awal aplikasi administrasi berbasis web, dirancang agar dapat dibungkus menjadi aplikasi desktop menggunakan Tauri 2.

## Status saat ini

Sudah tersedia:
- Dashboard responsif dengan navigasi modul.
- Tampilan AI Assistant dalam mode demo.
- Tampilan Approval Center dengan interaksi demo.
- Ringkasan workspace dan akses cepat.
- Struktur dasar Next.js + TypeScript.
- Contoh environment variables.

Belum tersedia pada tahap ini:
- Login dan manajemen sesi nyata.
- Database dan penyimpanan file.
- Koneksi OpenAI.
- Penyimpanan persetujuan di server.
- Integrasi Google Workspace.
- Paket desktop Tauri yang siap build.

## Persyaratan

- Node.js 20.9 atau lebih baru.
- npm.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Build production

```bash
npm run build
npm run start
```

## Struktur proyek

```text
adminflow-ai/
├── app/
│   ├── globals.css       # Design system dan responsive styles
│   ├── layout.tsx        # Root layout dan metadata
│   └── page.tsx          # Dashboard dan modul demo
├── components/           # Komponen UI berikutnya
├── lib/                  # Client/server utilities berikutnya
├── src-tauri/            # Lokasi konfigurasi desktop Tauri berikutnya
├── supabase/
│   └── migrations/       # SQL migrations berikutnya
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Tahap berikutnya

1. Tambahkan Supabase Auth dan tabel organisasi/profil/role.
2. Terapkan Row Level Security (RLS) untuk isolasi data per organisasi.
3. Tambahkan upload file ke Supabase Storage.
4. Tambahkan server-side AI route; API key hanya di server.
5. Implementasikan approval berbasis versi dokumen dan audit log.
6. Bungkus aplikasi dengan Tauri 2 untuk desktop.

## Catatan keamanan

Interaksi persetujuan yang terlihat di dashboard saat ini hanya simulasi UI. Tidak ada dokumen yang benar-benar disimpan atau dikirim. Jangan gunakan data sensitif/produksi sebelum autentikasi, otorisasi server, RLS, validasi file, dan audit log diimplementasikan.

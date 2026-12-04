# Undangan Pernikahan Digital — Teza & Caca

Website undangan pernikahan digital bernuansa **Islami & Adat Melayu** untuk pernikahan **Muhammad Teza Taufik** dan **Salsabila Zahira (Caca)**. Dirancang agar nyaman dibaca melalui layar ponsel maupun komputer, dengan perpaduan warna krem hangat, hijau beludru Melayu, dan sentuhan emas tanpa ilustrasi makhluk bernyawa.

---

## Ringkasan Acara

- **Mempelai Pria:** Muhammad Teza Taufik *(Putra dari Bapak Anajmi & Ibu Tengku Marsuyetni)*
- **Mempelai Wanita:** Salsabila Zahira — Caca *(Putri dari Bapak Syamsuri & Ibu Rasimah)*
- **Hari & Tanggal:** Ahad, 24 Januari 2027
- **Akad Nikah:** Pukul 09.00 WIB s.d. selesai
- **Resepsi:** Pukul 13.00 s.d. 16.00 WIB
- **Lokasi:** Gedung Poltekkes, Jalan Melur No. 102, Harjosari, Sukajadi, Pekanbaru, Riau
- **Turut Mengundang:**
  - Keluarga Tengku Zaikamar (Rahimahullah)
  - Keluarga M. Yunus Aceh (Rahimahullah)
  - Muhammad (Rahimahullah)
  - Masudi (Rahimahullah)

---

## Hal Menarik di Dalam Undangan

- **Pembuka Tirai Melayu:** Logo monogram **T & S** muncul terlebih dahulu dengan lafaz *Bismillahirrahmanirrahim*, lalu tirai beludru hijau tua tersibak perlahan membuka halaman sampul.
- **Ayat Suci & Doa:** Dilengkapi QS. Ar-Rum ayat 21 beserta artinya dan doa keberkahan bagi kedua mempelai.
- **Hitung Mundur & Pengingat Kalender:** Menampilkan waktu menuju hari akad serta tombol praktis untuk menyimpan jadwal Akad maupun Resepsi langsung ke kalender ponsel.
- **Peta Lokasi:** Tamu dapat melihat peta secara langsung, membuka penunjuk arah di Google Maps, atau menyalin alamat lengkap dengan sekali sentuh.
- **Ucapan, Doa & Kehadiran:** Tamu dapat menuliskan doa restu dan memilih status kehadiran. Tersedia pula pilihan untuk **menyamarkan nama** bila pengirim tidak ingin nama lengkapnya tampil secara terbuka.
- **Musik Latar Islami:** Dilengkapi lantunan nasyid vokal tanpa alat musik, dapat dinyalakan atau dibisukan kapan saja lewat tombol musik di pojok bawah. Sumber audio berlisensi CC0 1.0: [Mohamed Absolution — Amantu Billahi](https://archive.org/details/background-nasheed-1).
- **Bagian Opsional (Otomatis Tersembunyi Bila Kosong):** Foto mempelai, galeri foto, amplop digital (nomor rekening/QRIS), dan tombol kontak WhatsApp hanya tampil jika datanya diisi.

---

## Menyesuaikan Data Undangan

Seluruh teks acara, nama, jam, lokasi, daftar foto, lagu pengiring, nomor rekening, dan kontak WhatsApp terpusat di satu tempat pada berkas **`src/config/invitation.js`**.

Beberapa hal yang disarankan untuk diperiksa ulang sebelum tautan undangan dibagikan kepada para tamu:

1. **Jam Resepsi:** Sudah diatur pukul **13.00 s.d. 16.00 WIB**. Dapat disesuaikan kembali sewaktu-waktu dari berkas data jika ada perubahan jadwal.
2. **Teks Arab Ayat & Doa:** Periksa kembali lafaz Arab QS. Ar-Rum ayat 21 bersama mushaf Al-Qur'an cetak agar seluruh huruf dan harakat dipastikan tepat.
3. **Titik Peta Lokasi:** Ganti tautan peta dengan tautan berbagi resmi dari Google Maps bila ingin memastikan titik gedung paling akurat.
4. **Foto, Musik & Amplop Digital:** Musik latar Islami sudah aktif otomatis. Isi data foto maupun rekening/QRIS bila ingin menampilkannya, atau biarkan kosong bila ingin bagian tersebut tetap tersembunyi.
5. **Buku Tamu Ucapan Online:** Agar ucapan setiap tamu tersimpan terpusat dan dapat dibaca dari perangkat mana saja, sambungkan ke Supabase menggunakan contoh pengaturan pada `.env.example` dan panduan tabel di `supabase/schema.sql`.

---

## Cara Melihat & Menayangkan Website

Untuk membuka undangan di komputer pribadi:

```bash
npm install
npm run dev
```

Untuk menayangkannya secara gratis agar bisa dibuka lewat tautan oleh seluruh tamu, cukup hubungkan proyek ini ke layanan seperti **Vercel** atau **Netlify**. Apabila menggunakan penyimpanan ucapan online dari Supabase, masukkan alamat dan kunci akses proyek pada pengaturan layanan tersebut.

---

Dibuat oleh **[@rakandev](https://instagram.com/rakandev)**

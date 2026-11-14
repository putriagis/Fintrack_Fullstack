#nama project:
Fintrack

# Deskripsi project:
FinTrack adalah website pencatat keuangan pribadi untuk mencatat pemasukan dan pengeluaran sehari-hari, ini merupakan tahap ke 6 untuk pembuatan project fintrack ini dengan mengimplementasikan react.

## Halaman
- Dashboard: ringkasan saldo, pengeluaran per kategori, transaksi terakhir
- Riwayat Transaksi: tabel transaksi dengan filter, tombol detail, dan tombol hapus
- Detail Transaksi: foto struk, informasi, dan catatan transaksi
- Tambah Transaksi: form tambah transaksi

## Component
- Navbar: navigasi antarhalaman
- Dashboard: halaman dashboard berisi ringkasan saldo, pengeluaran per kategori, dan transaksi terakhir
- KartuRingkasan: satu kartu angka ringkasan
- RiwayatTransaksi: halaman riwayat dengan filter dan tabel
- BarisTransaksi: satu baris transaksi di tabel
- DetailTransaksi: halaman detail satu transaksi
- FormTransaksi: form tambah transaksi
- Footer: informasi mengenai identitas saya sebagai pembuat project ini

## Screenshot
•	Tampilan Dashboard di localhost:

 <img width="1535" height="778" alt="image" src="https://github.com/user-attachments/assets/9f8c71ea-d1d2-4876-87a8-7da3248194e4" />

•	Tampilan dashboard Ketika nominalnya di sembunyikan:
 
<img width="1530" height="778" alt="image" src="https://github.com/user-attachments/assets/53122756-8ebf-424f-a6fe-473c143e6c99" />

•	Tampilan tambah transaksi sebelum menambahkan:
 
<img width="1533" height="779" alt="image" src="https://github.com/user-attachments/assets/fc8bf780-3bf5-4209-a1e1-0ef59634c2f0" />

•	Tampilan Riwayat transaksi:
 
<img width="1534" height="785" alt="image" src="https://github.com/user-attachments/assets/2a374e7e-ce8d-44e5-88ee-f75557dbc7c0" />

•	Tampilan Riwayat transaksi kategori pemasukan:
 
<img width="1530" height="778" alt="image" src="https://github.com/user-attachments/assets/5c7d23f9-7248-41ff-aa86-6d273af2e264" />

•	Tampilan Riwayat transaksi kategori pengeluaran:
 
<img width="1531" height="772" alt="image" src="https://github.com/user-attachments/assets/738c5582-a9d1-4ce6-856c-452a2ed9857d" />

•	Tampilan form tambah transaksi setelah dilakukan tambahan:
 
 <img width="794" height="404" alt="image" src="https://github.com/user-attachments/assets/e3221e0e-1da1-47eb-a370-996dc72b420f" />
 <img width="773" height="399" alt="image" src="https://github.com/user-attachments/assets/25dcd81e-c20f-4d23-9b5b-4239c0a42caf" />

•	Tampilan form tambah transaksi jika data kosong:

<img width="797" height="411" alt="image" src="https://github.com/user-attachments/assets/9d5eecd0-93f0-4e7e-9fe4-3b3a76a585a3" />
 
•	Tampilan Riwayat transaksi setelah dilakukan penambahan:
 
<img width="814" height="412" alt="image" src="https://github.com/user-attachments/assets/6b14cc31-8b5c-409c-a58c-bd1c58e6ce52" />

•	Tampilan setelah memilih menu “kembalikan ke data awal”:
 
<img width="837" height="425" alt="image" src="https://github.com/user-attachments/assets/555d62e4-7069-4fb4-8f6c-b5096a2d372f" />

•	Tampilan detail masing-masing transaksi:
 
<img width="835" height="424" alt="image" src="https://github.com/user-attachments/assets/1d1c19bb-0d21-436a-95f0-6ca86c7a289d" />

<img width="776" height="395" alt="image" src="https://github.com/user-attachments/assets/2ce0ae92-98bc-4c1b-82e7-0d6699a93213" />

<img width="810" height="409" alt="image" src="https://github.com/user-attachments/assets/488d54dd-34aa-4913-8b01-e13e6ca158c4" />

implementasi loadiing,sukses dan error pada fintrack:
- tampilan sukses:
  <img width="975" height="498" alt="image" src="https://github.com/user-attachments/assets/63effe43-0e02-40cf-9092-2a9341631f02" />
- tampilan loading:
  <img width="975" height="495" alt="image" src="https://github.com/user-attachments/assets/6bb6cec3-644e-41a1-b3c9-99e20635899c" />
  agar tampilan dapat menampilkan kondisi loading saya menambahkan code berikut untuk testingnya, dan setelah testing saya menghapusnya seperti kondisi code semula (tampilan sukses):
  <img width="911" height="53" alt="image" src="https://github.com/user-attachments/assets/e5bfcfce-9ccf-4126-94d8-75259c63cfd3" />
- Tampilan error:
  <img width="975" height="498" alt="image" src="https://github.com/user-attachments/assets/3efc687c-e056-4c76-a783-8927f6c4c456" />
  agar tampilan dapat menampilkan kondisi error saya sengaja mengubah code berikut untuk testingnya, dan setelah testing saya menghapusnya seperti kondisi code semula (tampilan sukses):
 <img width="975" height="81" alt="image" src="https://github.com/user-attachments/assets/2b6a7850-b0dd-417b-a5dd-ff0eb1c55fde" />


Endpoint API yang dipakai yaitu menggunakan Frankfurter API dengan endpoint:

`https://api.frankfurter.dev/v1/latest?base=IDR&symbols=USD,EUR,SGD,MYR,JPY,AUD`

alasan pemilihan endpoint: Endpoint ini menampilkan kurs terbaru dari rupiah ke enam mata uang asing, Saya memilih endpoint ini karena FinTrack adalah aplikasi pencatat keuangan, sehingga fitur kurs ini bisa membantu pengguna saat ingin membeli barang dari luar negeri. Pengguna bisa langsung melihat kira-kira berapa harga barang tersebut dalam rupiah lewat kurs yang ditampilkan di FinTrack, lalu mempertimbangkan apakah jadi membeli atau tidak sesuai dengan kondisi keuangannya.

Penerapan pola loading dan error
Pola loading dan error saya buat di komponen `KursMataUang.jsx`. Saya pakai tiga state, yaitu `daftarKurs` untuk datanya, `loading` untuk menandai data sedang dimuat, dan `error` untuk menyimpan pesan kalau gagal.

Datanya diambil lewat fungsi `ambilKurs()` di dalam `useEffect`, dengan `try...catch...finally`:
- **try**: loading dinyalakan, error lama dihapus, lalu data diambil pakai `fetch`. Karena fetch tidak otomatis menganggap 404 sebagai error, saya cek sendiri pakai `if (!response.ok)`.
- **catch**: kalau gagal, pesan error disimpan ke state `error`.
- **finally**: loading dimatikan, supaya loading pasti berhenti baik berhasil maupun gagal.

Di tampilan:
- Kalau masih loading, muncul tulisan "Memuat data kurs..." dengan ikon loading.
- Kalau gagal, muncul kotak merah berisi pesan error dan tombol **Coba Lagi**.
- Kalau berhasil, data kurs tampil di tabel memakai `.map()` dengan `key={kurs.kode}`.

dan untuk tombool coba lagi polanya yaitu Tombol Coba Lagi mengubah nilai state percobaan dengan menambahkannya 1. Karena useEffect memakai dependency [percobaan], setiap kali nilai percobaan berubah, useEffect akan berjalan lagi dan memanggil ulang fungsi ambilKurs() untuk mengambil data dari API.




 

 


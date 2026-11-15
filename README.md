# FinTrack Fullstack

FinTrack adalah website pencatat keuangan pribadi untuk mencatat pemasukan dan pengeluaran sehari-hari. Repository ini berisi frontend (React + Vite) dan backend (NestJS) FinTrack. Data utama yang dikelola adalah Transaksi.

## Struktur
- fintrack-frontend: tampilan FinTrack (React)
- backend: REST API transaksi (NestJS)
- docs/screenshots: screenshot setiap tahapan

Pembuatan folder backend
<img width="975" height="152" alt="image" src="https://github.com/user-attachments/assets/c8756e75-d4bd-45d0-82d8-cfcc6d994244" />

<img width="975" height="152" alt="image" src="https://github.com/user-attachments/assets/6aacad63-f042-491f-8881-8b0d096faacd" />

testing
 <img width="975" height="193" alt="image" src="https://github.com/user-attachments/assets/4d3fb78d-b904-4b0c-8fbe-b8c38368b04b" />

 <img width="975" height="123" alt="image" src="https://github.com/user-attachments/assets/80955d45-1424-4b8b-b1c3-9cd069e5df15" />

Testing endppoint http:
GET keseluruhan
<img width="308" height="98" alt="image" src="https://github.com/user-attachments/assets/a48df68c-5009-4791-bdff-e9074c445872" />
<img width="487" height="602" alt="image" src="https://github.com/user-attachments/assets/99997c1e-09a4-413b-aa97-a4e75e1a0b61" />
<img width="638" height="402" alt="image" src="https://github.com/user-attachments/assets/7c4e2c93-de5f-4703-bab9-726c9a4cf208" />

Get berdasarkan id:
<img width="275" height="53" alt="image" src="https://github.com/user-attachments/assets/45e46403-f574-45ac-8d3a-1833b8b85b03" />

<img width="481" height="435" alt="image" src="https://github.com/user-attachments/assets/d0d2f64b-38ba-49a9-81b8-3c563aa38fa9" />

GET berdasarkan id yang tidak ada\
<img width="386" height="55" alt="image" src="https://github.com/user-attachments/assets/c737fc3c-626a-4ee9-8a59-a71a98ee5e93" />

<img width="483" height="321" alt="image" src="https://github.com/user-attachments/assets/17293d92-39ca-4ae5-958a-f9ee89a4cdcf" />

POST
<img width="775" height="350" alt="image" src="https://github.com/user-attachments/assets/1978048c-6335-490a-92ea-0e13820ef51f" />

<img width="833" height="777" alt="image" src="https://github.com/user-attachments/assets/c424fcb3-1271-4d16-b9c7-eff89c7dd0ec" />

POST dengan data yang sama:
<img width="858" height="384" alt="image" src="https://github.com/user-attachments/assets/fbac4778-fbb9-4e43-8c81-aaa2a33b7c7e" />

<img width="947" height="670" alt="image" src="https://github.com/user-attachments/assets/40e6d027-0e04-4536-b183-beb6cc28c6a2" />

POST dengan data yang tidak valid
<img width="538" height="347" alt="image" src="https://github.com/user-attachments/assets/2e5e9ea4-c086-42ec-80e0-e093b96784e7" />

<img width="691" height="794" alt="image" src="https://github.com/user-attachments/assets/c190f5b7-07ea-45ca-9aa8-06a5e5a70608" />

PATCH
<img width="547" height="241" alt="image" src="https://github.com/user-attachments/assets/bdafdebe-4f2f-480c-929e-900b2c14ba5d" />

<img width="716" height="797" alt="image" src="https://github.com/user-attachments/assets/4255c514-5910-4545-b786-a6812483e565" />

PATCH berdasarkan id yang tidak ada
<img width="517" height="86" alt="image" src="https://github.com/user-attachments/assets/11a12ddc-5b60-4e4b-819b-bf4e70da6717" />

<img width="788" height="609" alt="image" src="https://github.com/user-attachments/assets/f476d929-0170-4ffa-a1bf-0433324f70d6" />

delete berdasarkan id:
<img width="563" height="81" alt="image" src="https://github.com/user-attachments/assets/55686c9c-a95d-4857-9176-b4e1adc54528" />

<img width="759" height="400" alt="image" src="https://github.com/user-attachments/assets/cd874b77-4bb1-4fbc-8d6f-648fc7fd585b" />

delete berdasarkan id yang sudah di hapus
<img width="703" height="78" alt="image" src="https://github.com/user-attachments/assets/01e02d40-54f2-4f6a-8a73-0c3ca77241a1" />

<img width="727" height="650" alt="image" src="https://github.com/user-attachments/assets/d84e2650-c936-42f6-b3de-28ee0603d1a5" />

alur testing frontend
- 	Dashboard menampilkan data transaksi dari backend
<img width="875" height="736" alt="image" src="https://github.com/user-attachments/assets/f9a36e51-20d5-487b-9367-e3a740e21d8d" />

- Halaman Riwayat Transaksi sebelum pengujian
<img width="875" height="616" alt="image" src="https://github.com/user-attachments/assets/0289b57f-27ae-4e51-8aec-78ebbeac9b80" />

- Form Tambah Transaksi telah diisi
<img width="875" height="616" alt="image" src="https://github.com/user-attachments/assets/064167b2-f836-4d29-9620-fb5818cf7758" />

- Transaksi berhasil ditambahkan
<img width="875" height="630" alt="image" src="https://github.com/user-attachments/assets/ca04d26d-0b8b-49a9-84a2-0c21957b2ab6" />

- Riwayat Transaksi setelah data baru ditambahkan
<img width="875" height="616" alt="image" src="https://github.com/user-attachments/assets/b3fffe2f-ef3b-40ed-a534-b963e02eeec4" />

- Form Ubah Transaksi terisi otomatis dengan data lama
<img width="875" height="616" alt="image" src="https://github.com/user-attachments/assets/e57b9273-92dd-4b4c-b25b-2ec06966a8f3" />

- Perubahan data berhasil disimpan
<img width="875" height="630" alt="image" src="https://github.com/user-attachments/assets/a4989ea6-eca0-4de2-a7f1-469c35aed8e1" />

- Riwayat Transaksi setelah data diubah
<img width="875" height="616" alt="image" src="https://github.com/user-attachments/assets/fcfc3cdb-9c3a-4f36-b560-a52ee58edfdb" />

-	Data berhasil dihapus dari Riwayat Transaksi
<img width="875" height="616" alt="image" src="https://github.com/user-attachments/assets/28760325-1c54-47b7-84df-07352b42f509" />

- Setelah Muat Ulang Data, data tetap konsisten dengan server
<img width="875" height="616" alt="image" src="https://github.com/user-attachments/assets/012c0225-d552-462d-a6db-fd8404ee73dd" />

























 


# FinTrack Fullstack

FinTrack adalah website pencatat keuangan pribadi untuk mencatat pemasukan dan pengeluaran sehari-hari. Repository ini berisi frontend (React + Vite) dan backend (NestJS) FinTrack. Data utama yang dikelola adalah Transaksi.

## Struktur
- fintrack-frontend: tampilan FinTrack (React)
- backend: REST API transaksi (NestJS)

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

dokumentasi Tugas 10
Point 1
<img width="802" height="428" alt="image" src="https://github.com/user-attachments/assets/7de6875a-3e7e-4dd1-a0ca-99093535d91e" />

point 2
<img width="975" height="358" alt="image" src="https://github.com/user-attachments/assets/1af5aa2f-25b1-4247-9503-fd0e4a451355" />
<img width="822" height="302" alt="image" src="https://github.com/user-attachments/assets/59bd56e8-5db7-48b0-b0c3-d741f3f1f50d" />
<img width="805" height="363" alt="image" src="https://github.com/user-attachments/assets/41e9ea4f-da23-445e-99c2-d7f709026de4" />
<img width="690" height="612" alt="image" src="https://github.com/user-attachments/assets/57b8c2f2-57e4-41c7-abf1-6faf5f80cd19" />

poin 3
<img width="975" height="513" alt="image" src="https://github.com/user-attachments/assets/f9e30ddc-3270-4d4f-87dd-6c5f8865bbf9" />
<img width="975" height="214" alt="image" src="https://github.com/user-attachments/assets/8441d2b6-4286-42da-9629-9f63a3ecd300" />
<img width="975" height="436" alt="image" src="https://github.com/user-attachments/assets/b3ae71be-92b9-4103-982a-70218a16d083" />
<img width="934" height="563" alt="image" src="https://github.com/user-attachments/assets/b400fafe-0c0a-4d31-8e0f-8a8e7354ea0a" />

poin 4
struktur file setelah menambahkan src/prisma
<img width="262" height="599" alt="image" src="https://github.com/user-attachments/assets/c9979f37-e534-4165-ad9d-c503ea0408b1" />

point 5
Testing CRUD
- POST
  <img width="975" height="445" alt="image" src="https://github.com/user-attachments/assets/b28932df-3e8a-4afb-bd2d-083d8eb631f5" />
<img width="975" height="451" alt="image" src="https://github.com/user-attachments/assets/e8972b55-798f-4a12-8675-b273e29608db" />
<img width="975" height="434" alt="image" src="https://github.com/user-attachments/assets/df4da44b-7c7b-4c34-bc24-ca0a1f6ba9c3" />
<img width="975" height="448" alt="image" src="https://github.com/user-attachments/assets/6d50677c-d2ec-482e-95c1-b53e43b19454" />

Tampilan di pgAdmin
<img width="871" height="460" alt="image" src="https://github.com/user-attachments/assets/fe1fb8ae-b3a1-4879-8f57-8e27dfaa098a" />

- GET
  <img width="781" height="346" alt="image" src="https://github.com/user-attachments/assets/aade950e-a024-43a8-ac3c-128f970ec134" />
  <img width="656" height="389" alt="image" src="https://github.com/user-attachments/assets/cf277588-cb04-460a-80ab-7e3a1b56ec74" />

  - GET BERDASARKAN ID
  <img width="919" height="301" alt="image" src="https://github.com/user-attachments/assets/d7748fb4-1b3d-4490-841d-5f48e2abb0e2" />

  - PATCH
    <img width="945" height="409" alt="image" src="https://github.com/user-attachments/assets/17c7e101-4680-4e32-9db6-54f8643c2b13" />

  Tampilan database setelah melakukan patch
  <img width="805" height="430" alt="image" src="https://github.com/user-attachments/assets/4a309ced-0e2f-4f1a-a248-d4724ae07ca7" />

  - DELETE BERDASARKAN ID
    <img width="943" height="299" alt="image" src="https://github.com/user-attachments/assets/78a44f09-58be-40d0-a37a-9492cb35cbc3" />

 Tampilan database setelah melakukan delete
<img width="880" height="469" alt="image" src="https://github.com/user-attachments/assets/398828f1-b416-4479-9487-ffce496eac76" />

Setelah server di restart
Tampilan GET:
Note: Data yang tampil hanya 3 harena sebelum server di restart sudah dilakukan delete berdasarkan id sehingga jumlah datanya berkurang.
<img width="975" height="483" alt="image" src="https://github.com/user-attachments/assets/f974caf1-f613-4596-9be1-8d6cf5e7cfaf" />
<img width="975" height="223" alt="image" src="https://github.com/user-attachments/assets/1d7b6ce1-1dbe-4a37-a8cf-d4e5094d1e00" />

TESTING ERROR
- GET
  <img width="859" height="313" alt="image" src="https://github.com/user-attachments/assets/79df2970-9b74-4875-8a5e-7c1cabb13b99" />
  - POST
    <img width="951" height="352" alt="image" src="https://github.com/user-attachments/assets/b8e8ad8d-0d0c-4b34-935b-9a80591eadcd" />
  - PATCH
    <img width="975" height="407" alt="image" src="https://github.com/user-attachments/assets/00dcba56-1082-479c-825a-f2bc35335aad" />
  - DELETE
    <img width="975" height="370" alt="image" src="https://github.com/user-attachments/assets/cded7d85-4b51-4746-82d9-df22bde31b14" />

 point 6
 codingan lengkapnya terdapat di code github,berikut potongan codingannya yang berkaitan dengan endpoint statistik:
 <img width="975" height="259" alt="image" src="https://github.com/user-attachments/assets/9dd6672d-1b4a-40ad-87e3-10f467e3bdc9" />
 <img width="720" height="208" alt="image" src="https://github.com/user-attachments/assets/a157e4bf-0192-4fc2-9409-9fdae63ae519" />

testing di postman:
<img width="975" height="295" alt="image" src="https://github.com/user-attachments/assets/ce8115a9-7681-40ff-a972-3f805f017745" />

tampilan desktop
<img width="975" height="847" alt="image" src="https://github.com/user-attachments/assets/285496e2-4312-4544-9463-3fa1e403b2ab" />

tampilan mobile
<img width="631" height="956" alt="image" src="https://github.com/user-attachments/assets/613f1d52-a1bd-4da8-9087-cb4b9294049c" />

Note: pada tugas 11 dokumentasi screenshot serta penjelasannya ada pada file PDFnya

Note: pada tugas 12 penjelasan dan dokumentasi mengenai testing dan optimasi ada pada file PDF yang saya submit.

Note: pada tugas 13 diagram, penjelasan dan dokumentasi mengenai integrasi AI ada pada file PDF yang saya submit.




 



    







    

    







































 


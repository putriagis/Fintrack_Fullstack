export class Transaksi {
  id: number;
  tanggal: string;
  keterangan: string;
  jenis: string;
  kategori: string;
  nominal: number;
  catatan: string;
  foto: string | null;
  dibuatPada: Date;
}

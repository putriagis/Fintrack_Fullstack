export class Transaksi {
  id: number;
  tanggal: string;
  keterangan: string;
  jenis: string;
  kategori: string;
  nominal: number;
  catatan: string;
  prioritas: string;
  foto: string | null;
  dibuatPada: Date;
}

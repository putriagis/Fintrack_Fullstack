import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTransaksiDto } from './dto/create-transaksi.dto.js';
import { UpdateTransaksiDto } from './dto/update-transaksi.dto.js';
import { Transaksi } from './entities/transaksi.entity.js';

@Injectable()
export class TransaksiService {
  private daftarTransaksi: Transaksi[] = [
    {
      id: 1,
      tanggal: '2026-09-01',
      keterangan: 'Uang saku bulanan',
      jenis: 'pemasukan',
      kategori: 'Uang Saku',
      nominal: 1000000,
      catatan: 'Uang saku bulan September.',
      foto: '/pemasukan.jpg',
      dibuatPada: new Date('2026-09-01T08:00:00'),
    },
    {
      id: 2,
      tanggal: '2026-09-05',
      keterangan: 'Sarapan',
      jenis: 'pengeluaran',
      kategori: 'Makanan',
      nominal: 21000,
      catatan: 'Sarapan di kantin',
      foto: '/struk.png',
      dibuatPada: new Date('2026-09-05T07:30:00'),
    },
    {
      id: 3,
      tanggal: '2026-09-26',
      keterangan: 'Gojek',
      jenis: 'pengeluaran',
      kategori: 'Transportasi',
      nominal: 42000,
      catatan: 'Gojek ke kampus',
      foto: '/transportasi.png',
      dibuatPada: new Date('2026-09-26T09:15:00'),
    },
  ];
  private idBerikutnya = 4;

  create(createTransaksiDto: CreateTransaksiDto): Transaksi {
    const sudahAda = this.daftarTransaksi.some(
      (t) =>
        t.tanggal === createTransaksiDto.tanggal &&
        t.keterangan === createTransaksiDto.keterangan &&
        t.nominal === createTransaksiDto.nominal,
    );
    if (sudahAda) {
      throw new ConflictException(
        'Transaksi dengan tanggal, keterangan, dan nominal yang sama sudah dicatat',
      );
    }

    const transaksi: Transaksi = {
      id: this.idBerikutnya,
      tanggal: createTransaksiDto.tanggal,
      keterangan: createTransaksiDto.keterangan,
      jenis: createTransaksiDto.jenis,
      kategori: createTransaksiDto.kategori,
      nominal: createTransaksiDto.nominal,
      catatan: createTransaksiDto.catatan ?? '',
      foto: null,
      dibuatPada: new Date(),
    };
    this.idBerikutnya++;
    this.daftarTransaksi.push(transaksi);
    return transaksi;
  }

  findAll(): Transaksi[] {
    return this.daftarTransaksi;
  }

  findOne(id: number): Transaksi {
    const transaksi = this.daftarTransaksi.find((t) => t.id === id);
    if (!transaksi) {
      throw new NotFoundException(`Transaksi dengan id ${id} tidak ditemukan`);
    }
    return transaksi;
  }

  update(id: number, updateTransaksiDto: UpdateTransaksiDto): Transaksi {
    const transaksi = this.findOne(id);
    Object.assign(transaksi, updateTransaksiDto);
    return transaksi;
  }

  remove(id: number): void {
    const transaksi = this.findOne(id);
    this.daftarTransaksi = this.daftarTransaksi.filter(
      (t) => t.id !== transaksi.id,
    );
  }
}

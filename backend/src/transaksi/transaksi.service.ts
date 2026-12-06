import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTransaksiDto } from './dto/create-transaksi.dto.js';
import { UpdateTransaksiDto } from './dto/update-transaksi.dto.js';

@Injectable()
export class TransaksiService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTransaksiDto: CreateTransaksiDto) {
    const sudahAda = await this.prisma.transaksi.findFirst({
      where: {
        tanggal: createTransaksiDto.tanggal,
        keterangan: createTransaksiDto.keterangan,
        nominal: createTransaksiDto.nominal,
      },
    });
    if (sudahAda) {
      throw new ConflictException(
        'Transaksi dengan tanggal, keterangan, dan nominal yang sama sudah dicatat',
      );
    }

    return this.prisma.transaksi.create({
      data: {
        tanggal: createTransaksiDto.tanggal,
        keterangan: createTransaksiDto.keterangan,
        jenis: createTransaksiDto.jenis,
        kategori: createTransaksiDto.kategori,
        nominal: createTransaksiDto.nominal,
        catatan: createTransaksiDto.catatan ?? '',
        prioritas: createTransaksiDto.prioritas ?? 'medium',
      },
    });
  }

  findAll() {
    return this.prisma.transaksi.findMany({ orderBy: { id: 'asc' } });
  }

  async statistik() {
    const [total, pemasukan, pengeluaran] = await this.prisma.$transaction([
      this.prisma.transaksi.count(),
      this.prisma.transaksi.count({ where: { jenis: 'pemasukan' } }),
      this.prisma.transaksi.count({ where: { jenis: 'pengeluaran' } }),
    ]);
    return { total, pemasukan, pengeluaran };
  }

  async findOne(id: number) {
    const transaksi = await this.prisma.transaksi.findUnique({
      where: { id },
    });
    if (!transaksi) {
      throw new NotFoundException(`Transaksi dengan id ${id} tidak ditemukan`);
    }
    return transaksi;
  }

  async update(id: number, updateTransaksiDto: UpdateTransaksiDto) {
    try {
      return await this.prisma.transaksi.update({
        where: { id },
        data: updateTransaksiDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(
          `Transaksi dengan id ${id} tidak ditemukan`,
        );
      }
      throw error;
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.transaksi.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(
          `Transaksi dengan id ${id} tidak ditemukan`,
        );
      }
      throw error;
    }
  }
}

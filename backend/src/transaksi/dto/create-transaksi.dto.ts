import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateTransaksiDto {
  @IsDateString({}, { message: 'Tanggal harus berformat YYYY-MM-DD' })
  tanggal: string;

  @IsString()
  @MinLength(3, { message: 'Keterangan minimal 3 karakter' })
  keterangan: string;

  @IsIn(['pemasukan', 'pengeluaran'], {
    message: 'Jenis harus pemasukan atau pengeluaran',
  })
  jenis: string;

  @IsString()
  @IsNotEmpty({ message: 'Kategori wajib diisi' })
  kategori: string;

  @IsInt({ message: 'Nominal harus berupa bilangan bulat' })
  @Min(1, { message: 'Nominal minimal 1' })
  nominal: number;

  @IsOptional()
  @IsString()
  catatan?: string;

  @IsOptional()
  @IsIn(['low', 'medium', 'high'], {
    message: 'Prioritas harus low, medium, atau high',
  })
  prioritas?: string;
}

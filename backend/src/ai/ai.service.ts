import { BadGatewayException, Injectable, Logger } from '@nestjs/common';
import { SuggestPriorityDto } from './dto/suggest-priority.dto.js';
import { parseAiPriority } from './ai.utils.js';

const PESAN_GAGAL =
  'Layanan AI sedang bermasalah, isi prioritas secara manual';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  async suggestPriority(dto: SuggestPriorityDto) {
    const apiKey = process.env.AI_API_KEY;
    if (!apiKey) {
      this.logger.error('AI_API_KEY belum diisi di .env');
      throw new BadGatewayException(PESAN_GAGAL);
    }

    let response: Response;
    try {
      response = await fetch(process.env.AI_API_URL!, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          model: process.env.AI_MODEL,
          temperature: 0,
          max_tokens: 150,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                'Kamu menilai prioritas transaksi keuangan. Balas hanya dengan JSON seperti {"priority":"low|medium|high","reason":"satu kalimat lengkap dalam bahasa Indonesia yang menjelaskan kenapa prioritasnya demikian"}.',
            },
            {
              role: 'user',
              content: `Keterangan: ${dto.title}\nCatatan: ${dto.description ?? ''}`,
            },
          ],
        }),
      });
    } catch (e) {
      this.logger.error(`Gagal menghubungi layanan AI: ${(e as Error).message}`);
      throw new BadGatewayException(PESAN_GAGAL);
    }

    if (response.status === 400) {
      this.logger.warn('Layanan AI menolak membuat JSON, memakai nilai cadangan');
      return parseAiPriority(null);
    }

    if (!response.ok) {
      const detail = (await response.text().catch(() => '')).slice(0, 300);
      this.logger.error(`Layanan AI membalas status ${response.status}: ${detail}`);
      throw new BadGatewayException(PESAN_GAGAL);
    }

    let data: unknown = null;
    try {
      data = await response.json();
    } catch {
      this.logger.error('Balasan layanan AI bukan JSON');
    }

    return parseAiPriority(data);
  }
}

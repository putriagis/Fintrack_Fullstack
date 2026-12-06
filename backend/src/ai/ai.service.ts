import { BadGatewayException, Injectable } from '@nestjs/common';
import { SuggestPriorityDto } from './dto/suggest-priority.dto.js';
import { parseAiPriority } from './ai.utils.js';

@Injectable()
export class AiService {
  async suggestPriority(dto: SuggestPriorityDto) {
    const response = await fetch(process.env.AI_API_URL!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.AI_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL,
        messages: [
          {
            role: 'system',
            content:
              'Kamu menilai prioritas transaksi keuangan. Balas hanya dengan JSON seperti {"priority":"low|medium|high","reason":"alasan singkat dalam bahasa Indonesia"}.',
          },
          {
            role: 'user',
            content: `Keterangan: ${dto.title}\nCatatan: ${dto.description ?? ''}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new BadGatewayException('Layanan AI tidak dapat dihubungi');
    }

    const data = await response.json();
    try {
      return parseAiPriority(data);
    } catch (e) {
      throw new BadGatewayException((e as Error).message);
    }
  }
}

export const VALID = ['low', 'medium', 'high'] as const;
export type Priority = (typeof VALID)[number];

export function normalizePriority(value: unknown): Priority {
  if (typeof value !== 'string') {
    return 'medium';
  }
  const teks = value.trim().toLowerCase();
  if ((VALID as readonly string[]).includes(teks)) {
    return teks as Priority;
  }
  return 'medium';
}

export interface SuggestedPriority {
  priority: Priority;
  reason: string;
}

export function parseAiPriority(data: any): SuggestedPriority {
  const fallback: SuggestedPriority = {
    priority: 'medium',
    reason: 'Tidak ada alasan',
  };

  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== 'string') {
    return fallback;
  }

  const awal = content.indexOf('{');
  const akhir = content.lastIndexOf('}');
  if (awal === -1 || akhir <= awal) {
    return fallback;
  }

  let parsed: any;
  try {
    parsed = JSON.parse(content.slice(awal, akhir + 1));
  } catch {
    return fallback;
  }

  const reason =
    typeof parsed?.reason === 'string'
      ? parsed.reason.trim().slice(0, 200)
      : '';

  return {
    priority: normalizePriority(parsed?.priority),
    reason: reason || fallback.reason,
  };
}

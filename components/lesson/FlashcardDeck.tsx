'use client';

import React, { useMemo } from 'react';
import type { FlashcardItem } from '@/lib/types';
import {
  MemoriesCard,
  type MemoryItem,
} from '@/components/custom/blocks/MemoriesCardBlock';

const ACCENTS: NonNullable<MemoryItem['accent']>[] = [
  'violet',
  'emerald',
  'cyan',
  'amber',
  'rose',
];

export function FlashcardDeck({ cards }: { cards: FlashcardItem[] }) {
  const memoryItems: MemoryItem[] = useMemo(
    () =>
      cards.map((card, idx) => ({
        id: card.id,
        tag: `Kiến thức đáng nhớ · #${idx + 1}`,
        title: card.front,
        revealText: card.back,
        metaPrimary: 'Active Recall · Nhấp để xem đáp án',
        metaSecondary: 'Kéo thả sang trái/phải để qua thẻ',
        accent: ACCENTS[idx % ACCENTS.length],
      })),
    [cards]
  );

  if (cards.length === 0) return null;

  const deckKey = cards.map((c) => c.id).join('-');

  return (
    <MemoriesCard
      key={deckKey}
      items={memoryItems}
      enableReveal
      className="py-2"
    />
  );
}

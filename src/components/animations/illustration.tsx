'use client';

import dynamic from 'next/dynamic';
import { useMotion } from '@/hooks/useMotion';

type CardName = 'AgentCard' | 'DevelopmentCard' | 'AiToCodeCard' | 'UxUiCard' | 'SystemCard'
  | 'MvpCard' | 'RedesignCard' | 'BlogCard' | 'ServiceCard' | 'ContactFormCard';

const Card = dynamic(async () => {
  const cards = await import('./tech.animation');
  return function IllustrationCard({ name }: { name: CardName }) {
    const Graphic = cards[name];
    return <Graphic isHovered />;
  };
}, { ssr: false });

export function Illustration({ name }: { name: CardName }) {
  const { ref, active } = useMotion();
  return (
    <div ref={ref} aria-hidden="true" className="illustration w-full h-full min-h-56">
      {active && <Card name={name} />}
    </div>
  );
}

'use client';

import { useInView } from '@/hooks/useInView';
import styles from './intro.module.css';

// Dots keep the hero visible through the edge even after the last step.
const pixelSteps = Array<string>(6).fill('');
[
  '.........5...................5......',
  '...4.2..5...4.....5...3......54....5',
  '3...4.51.4.35.243.5.2..445.2..5.35..',
  '4231.2.43.4.225..1234.5..21353.1524.',
  '02134200125031013.002341151024300152',
].forEach((row, y) => {
  row.split('').forEach((step, x) => {
    if (step !== '.') pixelSteps[Number(step)] += `M${x} ${y}h1v1h-1Z`;
  });
});

export function PixelEdge() {
  // Trigger from the bottom row so the first blink is visible even on wide screens.
  const { ref, isInView } = useInView(0, '0px 0px -120px', false);
  return (
    <div ref={ref} className={styles.pixels} data-active={isInView}>
      <svg aria-hidden="true" viewBox="0 0 36 5"
        preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
        <defs>
          <linearGradient id="examples-edge" gradientUnits="userSpaceOnUse" x2="36">
            <stop offset="50%" stopColor="var(--project-bg, white)" />
            <stop offset="50%" stopColor="var(--agent-bg, white)" />
          </linearGradient>
        </defs>
        {pixelSteps.map((path, step) => (
          <path key={step} d={path} style={{ animationDelay: `${step * 85}ms` }} />
        ))}
      </svg>
    </div>
  );
}

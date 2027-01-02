'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';

type Screen = [file: string, title: string, description: string];

export function Screens({
  vi,
  items,
  hero = false,
}: {
  vi: boolean;
  items: Screen[];
  hero?: boolean;
}) {
  const [selected, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [file, title, description] = items[selected];
  const src = '/agents/' + file + '.webp';
  const open = vi ? 'Phóng to giao diện' : 'Enlarge screenshot';
  return (
    <div className="ag-screens">
      <div className="ag-shot">
        <button
          type="button"
          aria-label={open + ' · ' + title}
          onClick={() => dialog.current?.showModal()}
        >
          <Image src={src} width={1600} height={1000} alt={title} priority={hero} unoptimized />
          <span>
            <Expand size={17} />
          </span>
        </button>
        <dialog
          aria-label={title}
          ref={dialog}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
        >
          <button
            type="button"
            aria-label={vi ? 'Đóng' : 'Close'}
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <Image src={src} width={1600} height={1000} alt={title} unoptimized />
        </dialog>
      </div>
      <div className="ag-selector">
        {items.length > 1 && (
          <div className="ag-modes">
            {items.map(([key, name], i) => (
              <button key={key} aria-pressed={i === selected} onClick={() => select(i)}>
                {name}
              </button>
            ))}
          </div>
        )}
        <p aria-live="polite">{description}</p>
      </div>
    </div>
  );
}

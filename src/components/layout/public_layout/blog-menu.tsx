'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { BlogGroup } from './blog-groups';

const href = (slug: string) => ({
  pathname: '/blogs/[cate-slug]' as const,
  params: { 'cate-slug': slug },
});

const row = 'flex items-center justify-between gap-2 px-3 py-2.5 text-sm hover:bg-primary-50 hover:text-main [overflow-wrap:anywhere]';

export function BlogMenu({ groups, className }: { groups: BlogGroup[]; className: string }) {
  const vi = useLocale() === 'vi';
  const [open, setOpen] = useState(false);
  const [selected, select] = useState('');
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const parents = groups.filter(group => group.children.length);
  const leaves = groups.filter(group => !group.children.length);
  const current = parents.find(group => group.slug === selected) ?? parents[0];

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      if (menu.current?.contains(document.activeElement)) toggle.current?.focus();
    };
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  if (!groups.length) return <Link href="/blogs" className={className}>{vi ? 'Bài viết' : 'Blog'}</Link>;

  return (
    <div
      ref={menu}
      onPointerEnter={e => { if (e.pointerType === 'mouse') setOpen(true); }}
      onPointerLeave={e => { if (e.pointerType === 'mouse' && !e.currentTarget.querySelector(':focus-visible')) setOpen(false); }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    >
      <div className={className}>
        <Link href="/blogs" prefetch={false} onClick={() => setOpen(false)}>{vi ? 'Bài viết' : 'Blog'}</Link>
        <button ref={toggle} aria-expanded={open} aria-controls="blog-menu"
          aria-label={vi ? 'Danh mục blog' : 'Blog categories'}
          className="cursor-pointer p-2 -my-2 -mr-2" onClick={() => setOpen(!open)}>
          <ChevronDown size={14} className={open ? 'rotate-180' : ''} />
        </button>
      </div>
      <div id="blog-menu" hidden={!open} className="absolute inset-x-0 top-[calc(100%-16px)] pt-5 z-50">
        <div className="mx-auto grid max-w-[960px] grid-cols-[25%_1fr] border border-primary-200 bg-white text-slate-800 shadow-2xl"
          onClick={e => { if ((e.target as Element).closest('a')) setOpen(false); }}>
          <Link href="/blogs" prefetch={false}
            className="group flex flex-col justify-between gap-12 p-6 text-white bg-primary-950 bg-[repeating-radial-gradient(ellipse_at_125%_100%,transparent_0_10px,#7dd3fc38_11px,transparent_12px),linear-gradient(145deg,#031d42_25%,#0056ac_80%,#35bfff)]">
            <span className="text-3xl font-semibold tracking-tight">Vietstrix<br />Blog</span>
            <span className="flex items-center justify-between bg-white px-3 py-3 text-sm text-main group-hover:bg-primary-100">
              {vi ? 'Tất cả bài viết' : 'All posts'} <ArrowUpRight size={17} />
            </span>
          </Link>
          <div className="max-h-[calc(100dvh-120px)] overflow-y-auto overscroll-contain">
            {current && (
              <div className="grid grid-cols-[34%_1fr]">
                <div className="bg-slate-50 py-5 pl-3">
                  <p className="px-3 mb-3 text-sm text-slate-600">{vi ? 'Danh mục' : 'Categories'}</p>
                  {parents.map(group => (
                    <button key={group.slug} type="button" aria-pressed={current === group}
                      onPointerEnter={e => { if (e.pointerType === 'mouse') select(group.slug); }}
                      onClick={() => select(group.slug)}
                      className={`${row} w-full cursor-pointer text-left aria-pressed:bg-primary-100 aria-pressed:text-main aria-pressed:font-semibold`}>
                      {group.title}<ChevronRight size={16} className="shrink-0" />
                    </button>
                  ))}
                </div>
                <div className="p-5">
                  <Link href={href(current.slug)} prefetch={false} className="mx-3 mb-3 flex items-center gap-2 text-sm font-semibold text-main hover:underline [overflow-wrap:anywhere]">
                    {current.title} <ArrowUpRight size={16} className="shrink-0" />
                  </Link>
                  <div className="grid grid-cols-2">
                    {current.children.map(child => (
                      <Link key={child.slug} href={href(child.slug)} prefetch={false} className={row}>{child.title}</Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {!!leaves.length && (
              <div className="border-t border-slate-200 first:border-0 px-3 py-5">
                <p className="px-3 mb-2 text-sm text-slate-600">
                  {current ? (vi ? 'Chủ đề khác' : 'Other topics') : (vi ? 'Danh mục' : 'Categories')}
                </p>
                <div className="grid grid-cols-3">
                  {leaves.map(group => (
                    <Link key={group.slug} href={href(group.slug)} prefetch={false} className={row}>{group.title}</Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MobileBlogMenu({ groups, close }: { groups: BlogGroup[]; close: () => void }) {
  const vi = useLocale() === 'vi';
  const [expanded, expand] = useState(false);
  const [selected, select] = useState('');
  return (
    <div className="text-main [overflow-wrap:anywhere]">
      <div className="flex items-center">
        <Link href="/blogs" prefetch={false} onClick={close} className="flex-1 p-3 font-medium">{vi ? 'Bài viết' : 'Blog'}</Link>
        {!!groups.length && (
          <button aria-label={vi ? 'Danh mục blog' : 'Blog categories'} aria-expanded={expanded}
            onClick={() => expand(!expanded)} className="p-3">
            <ChevronDown size={20} className={expanded ? 'rotate-180' : ''} />
          </button>
        )}
      </div>
      {expanded && groups.map(group => (
        <div key={group.slug} className="ml-3 border-l border-primary-200 text-sm">
          <div className="flex items-center">
            <Link href={href(group.slug)} prefetch={false} onClick={close} className="flex-1 p-3">{group.title}</Link>
            {!!group.children.length && (
              <button aria-expanded={selected === group.slug} aria-label={group.title} className="p-3"
                onClick={() => select(selected === group.slug ? '' : group.slug)}>
                <ChevronDown size={20} className={selected === group.slug ? 'rotate-180' : ''} />
              </button>
            )}
          </div>
          {selected === group.slug && group.children.map(child => (
            <Link key={child.slug} href={href(child.slug)} prefetch={false} onClick={close}
              className="block bg-primary-50 p-3 pl-6">{child.title}</Link>
          ))}
        </div>
      ))}
    </div>
  );
}

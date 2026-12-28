'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import styles from './intro.module.css';

const examples = {
  vi: [
    ['Lịch sáng nay', 'Sáng nay nên liên hệ với ai trước?', 'Minh An cần báo giá 20 tài khoản trước 10 giờ. An Phú hẹn gọi lại lúc 11 giờ.'],
    ['Soạn email cho Minh An', 'Soạn giúp tôi email xác nhận với Minh An.', 'Chào anh chị Minh An, em đã nhận yêu cầu báo giá cho 20 tài khoản. Em sẽ gửi bảng giá trước 10 giờ sáng nay. Anh chị có cần tách riêng chi phí triển khai không ạ?'],
    ['Gọi cho An Phú', 'Tôi nên hỏi An Phú điều gì khi gọi lại?', 'An Phú hẹn lúc 11 giờ. Bạn có thể hỏi “Anh chị muốn dùng thử cho nhóm nào trước, và nhóm đó có bao nhiêu người?”'],
  ],
  en: [
    ['Morning schedule', 'Who should I contact first this morning?', 'Minh An needs a quote for 20 accounts by 10 am. An Phu asked for a call at 11 am.'],
    ['Email Minh An', 'Draft a reply to Minh An.', 'Hi Minh An, thanks for requesting a quote for 20 accounts. I’ll send it by 10 am today. Would you like setup costs listed separately?'],
    ['Call An Phu', 'What should I ask An Phu on the call?', 'An Phu asked for a call at 11 am. Try asking “Which team would you like to start the trial with, and how many people are on that team?”'],
  ],
};

export function SalesExample({ index = 0 }: { index?: number }) {
  const vi = useLocale() === 'vi';
  const [, question, answer] = examples[vi ? 'vi' : 'en'][index];
  return (
    <div className={styles.chat} aria-live="polite" aria-atomic="true">
      <span className={styles.label}>{vi ? 'Hội thoại mẫu' : 'Sample conversation'}</span>
      <p className="self-end rounded-2xl rounded-br-none bg-sky-100 px-4 py-2.5 text-main">{question}</p>
      <div className="border-l-2 border-sky-300 pl-3">
        <strong className="text-sm text-sky-200">AI Agent</strong>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export function SalesTrigger({ followUp = false }: { followUp?: boolean }) {
  const vi = useLocale() === 'vi';
  const first = followUp ? 1 : 0;
  const [index, setIndex] = useState(first);
  return (
    <Dialog onOpenChange={open => { if (open) setIndex(first); }}>
      <DialogTrigger className="cursor-pointer inline-flex items-center gap-1 min-h-11 font-semibold hover:underline underline-offset-4">
        {followUp
          ? (vi ? 'Xem tiếp hội thoại' : 'Continue the chat')
          : (vi ? 'Xem hội thoại mẫu với AI' : 'See a sample AI conversation')}
        <ArrowUpRight size={17} />
      </DialogTrigger>
      <DialogContent className="bg-white text-main max-h-[90svh] overflow-y-auto p-4 sm:p-6">
        <DialogTitle className="pr-6 text-xl">{vi ? 'AI Agent cho đội bán hàng' : 'An AI agent for sales'}</DialogTitle>
        <DialogDescription className="text-sm text-slate-600">
          {vi ? 'Ví dụ dùng dữ liệu giả lập. AI không gọi điện hay gửi email thật.' : 'This sample uses fictional data. No calls or emails are sent.'}
        </DialogDescription>
        <SalesExample index={index} />
        <div className="flex flex-wrap gap-2">
          {examples[vi ? 'vi' : 'en'].map(([label], i) => (
            <button key={label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}
              className="cursor-pointer min-h-11 px-3 text-sm border border-slate-300 hover:bg-sky-50 aria-pressed:bg-sky-100 aria-pressed:border-main">
              {label}
            </button>
          ))}
        </div>
        <DialogClose asChild>
          <Link href={{ pathname: '/services/ai-agent-development', hash: 'quote' }}
            className="inline-flex items-center justify-center gap-2 bg-main text-white px-3 py-3 font-semibold">
            {vi ? 'Tư vấn xây dựng AI Agent' : 'Discuss your AI agent'} <ArrowUpRight size={18} />
          </Link>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

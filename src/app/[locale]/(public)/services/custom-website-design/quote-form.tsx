'use client';

import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import ReCAPTCHA from 'react-google-recaptcha';
import { toast } from 'sonner';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { CreateContactDTO, CreateContactSchema } from '@/types/portfolio';
import { useCreateContact } from '@/hooks/contact/useContact';
import { trackGenerateLead } from '@/utils/analytics';
import { logError } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input, Label, Textarea } from '@/components/ui';
import { copy, type LocaleKey } from './copy';

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();

interface QuoteFormProps {
  locale: LocaleKey;
  aiAgent?: boolean;
}

type QuoteFormFields = Omit<CreateContactDTO, 'captcha_token'>;

export function QuoteForm({ locale, aiAgent = false }: QuoteFormProps) {
  const vi = locale === 'vi';
  const base = copy[locale].quote.form;
  const prefix = aiAgent ? '[AI Agent] ' : '';
  const t = aiAgent ? {
    ...base,
    title: vi ? 'Nhận báo giá AI Agent' : 'Get an AI agent quote',
    subtitle: vi ? 'Mô tả quy trình hiện tại và kết quả bạn muốn nhận.' : 'Describe your workflow and the outcome you need.',
    messageLabel: vi ? 'Bạn muốn AI Agent làm gì? *' : 'What should your AI agent do? *',
    messagePlaceholder: vi
      ? 'Đội bán hàng nhận khoảng 50 yêu cầu mỗi ngày. Tôi muốn AI tra bảng giá và soạn báo giá để nhân viên duyệt.'
      : 'Our sales team handles 50 inquiries a day. We need an agent to check prices and draft quotes for staff approval.',
  } : base;
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [captchaToken, setCaptchaToken] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<QuoteFormFields>({
    resolver: zodResolver(CreateContactSchema.omit({ captcha_token: true })),
    defaultValues: {
      full_name: '',
      email: '',
      phone_number: '',
      message: '',
    },
  });

  const addContactMutation = useCreateContact();
  const isLoading = addContactMutation.isPending;

  const onSubmit = async (data: QuoteFormFields) => {
    if (!siteKey) return;

    const token = captchaToken || recaptchaRef.current?.getValue() || '';
    if (!token) {
      toast.error(t.captchaMissing);
      return;
    }

    const payload: CreateContactDTO = {
      full_name: data.full_name.trim(),
      email: data.email.trim(),
      phone_number: data.phone_number.trim(),
      message: prefix + data.message.trim(),
      captcha_token: token,
    };

    try {
      await addContactMutation.mutateAsync(payload);
      trackGenerateLead({
        lead_type: 'quote',
        method: aiAgent ? 'ai_agent_form' : 'custom_website_design_form',
      });
      form.reset();
      setCaptchaToken('');
      recaptchaRef.current?.reset();
      setSubmitted(true);
    } catch (error) {
      logError('Error submitting quote request:', error);
      toast.error(error instanceof Error ? error.message : t.errorFallback);
    }
  };

  if (submitted) {
    return (
      <div className="relative border border-primary-200 bg-white p-6 sm:p-8 shadow-sm">
        <span aria-hidden className="absolute top-2.5 left-2.5 text-xs text-primary-300">+</span>
        <span aria-hidden className="absolute top-2.5 right-2.5 text-xs text-primary-300">+</span>
        <span aria-hidden className="absolute bottom-2.5 left-2.5 text-xs text-primary-300">+</span>
        <span aria-hidden className="absolute bottom-2.5 right-2.5 text-xs text-primary-300">+</span>

        <div className="flex flex-col items-start gap-4 py-6">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary-200 bg-sky-50 text-blue-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-main">
            {t.successTitle}
          </h3>
          <p className="leading-relaxed text-slate-700">{t.successBody}</p>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(false)}
            className="mt-2 border-main/30 text-main hover:bg-sky-50"
          >
            {t.sendAnother}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative border border-primary-200 bg-white p-6 sm:p-8 shadow-sm">
      <span aria-hidden className="absolute top-2.5 left-2.5 text-xs text-primary-300">+</span>
      <span aria-hidden className="absolute top-2.5 right-2.5 text-xs text-primary-300">+</span>
      <span aria-hidden className="absolute bottom-2.5 left-2.5 text-xs text-primary-300">+</span>
      <span aria-hidden className="absolute bottom-2.5 right-2.5 text-xs text-primary-300">+</span>

      <div className="mb-6 border-b border-slate-100 pb-4">
        <h3 className="font-heading text-2xl font-bold text-main">{t.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{t.subtitle}</p>
      </div>

      <form
        onSubmit={(event) => void form.handleSubmit(onSubmit)(event)}
        className="space-y-5"
        noValidate={!aiAgent}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="quote_full_name" className="font-semibold text-main">
              {t.nameLabel}
            </Label>
            <Input
              id="quote_full_name"
              required={aiAgent}
              type="text"
              placeholder={t.namePlaceholder}
              {...form.register('full_name')}
              className="border-slate-200 focus-visible:border-blue-600"
            />
            {form.formState.errors.full_name && (
              <p className="text-xs text-red-600">
                {form.formState.errors.full_name.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="quote_phone_number" className="font-semibold text-main">
              {t.phoneLabel}
            </Label>
            <Input
              id="quote_phone_number"
              required={aiAgent}
              type="tel"
              placeholder={t.phonePlaceholder}
              {...form.register('phone_number')}
              className="border-slate-200 focus-visible:border-blue-600"
            />
            {form.formState.errors.phone_number && (
              <p className="text-xs text-red-600">
                {form.formState.errors.phone_number.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="quote_email" className="font-semibold text-main">
            {t.emailLabel}
          </Label>
          <Input
            id="quote_email"
            required={aiAgent}
            type="email"
            placeholder={t.emailPlaceholder}
            {...form.register('email')}
            className="border-slate-200 focus-visible:border-blue-600"
          />
          {form.formState.errors.email && (
            <p className="text-xs text-red-600">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="quote_message" className="font-semibold text-main">
            {t.messageLabel}
          </Label>
          <Textarea
            id="quote_message"
            required={aiAgent}
            maxLength={1000 - prefix.length}
            placeholder={t.messagePlaceholder}
            {...form.register('message')}
            className="min-h-[120px] border-slate-200 focus-visible:border-blue-600"
          />
          {form.formState.errors.message && (
            <p className="text-xs text-red-600">
              {form.formState.errors.message.message}
            </p>
          )}
        </div>

        <div className="pt-1">
          {siteKey ? (
            <ReCAPTCHA
              ref={recaptchaRef}
              sitekey={siteKey}
              size={aiAgent ? 'compact' : 'normal'}
              onChange={(token) => setCaptchaToken(token || '')}
              onExpired={() => setCaptchaToken('')}
            />
          ) : (
            <p className="rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-slate-700">
              {t.unavailablePrefix}
              <a
                className="font-semibold text-main underline"
                href="mailto:contact@vietstrix.com"
              >
                contact@vietstrix.com
              </a>
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={!siteKey || isLoading}
          className="h-12 w-full cursor-pointer bg-main text-sm font-semibold text-white hover:bg-blue-800 sm:text-base"
        >
          <span>{isLoading ? t.submitting : t.submit}</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}

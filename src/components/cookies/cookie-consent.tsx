'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { updateGoogleConsent } from '@/utils/analytics';
import { useTranslations } from 'next-intl';

const CONSENT_KEY = 'vietstrix_cookie_consent';

type ConsentStatus = 'accepted' | 'declined' | null;

function getConsent(): ConsentStatus {
  if (typeof window === 'undefined') return null;
  const value = localStorage.getItem(CONSENT_KEY);
  if (value === 'accepted' || value === 'declined') return value;
  return null;
}

function setConsent(status: 'accepted' | 'declined') {
  localStorage.setItem(CONSENT_KEY, status);
}

export default function CookieConsent() {
  const t = useTranslations('Cookie');
  const banner = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hasDecision, setHasDecision] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (consent === null) {
      // Small delay so it doesn't flash on load
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
    updateGoogleConsent(consent === 'accepted' ? 'granted' : 'denied');
    const frame = requestAnimationFrame(() => setHasDecision(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleAccept = useCallback(() => {
    setConsent('accepted');
    updateGoogleConsent('granted');
    setVisible(false);
    setHasDecision(true);
  }, []);

  const handleDecline = useCallback(() => {
    setConsent('declined');
    updateGoogleConsent('denied');
    setVisible(false);
    setHasDecision(true);
  }, []);

  const handleOpenPreferences = useCallback(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    const element = banner.current;
    if (!visible || !element) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      const height = element.offsetHeight + parseFloat(getComputedStyle(element).bottom);
      root.style.setProperty('--cookie-space', (height + 10) + 'px');
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--cookie-space');
    };
  }, [visible]);

  if (visible) {
    return (
        <div
          ref={banner}
          id="cookie-consent-banner"
          role="dialog"
          aria-label={t('title')}
          className="cookie-consent enter-view"
        >
          <div>
            {/* Decorative glow */}
            <div className="cookie-consent__glow" aria-hidden="true" />

            <div className="cookie-consent__inner">
              {/* Icon + Text row */}
              <div className="cookie-consent__row">
                <div className="cookie-consent__icon" aria-hidden="true">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                    <path d="M8.5 8.5v.01" />
                    <path d="M16 15.5v.01" />
                    <path d="M12 12v.01" />
                    <path d="M11 17v.01" />
                    <path d="M7 14v.01" />
                  </svg>
                </div>

                <div className="cookie-consent__text">
                  <p className="cookie-consent__title">{t('title')}</p>
                  <p className="cookie-consent__desc">{t('description')}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="cookie-consent__actions">
                <button
                  id="cookie-decline-btn"
                  type="button"
                  onClick={handleDecline}
                  className="cookie-consent__btn cookie-consent__btn--decline"
                >
                  {t('decline')}
                </button>
                <button
                  id="cookie-accept-btn"
                  type="button"
                  onClick={handleAccept}
                  className="cookie-consent__btn cookie-consent__btn--accept"
                >
                  {t('accept')}
                </button>
              </div>
            </div>
          </div>
        </div>
    );
  }

  return hasDecision ? (
        <button
          id="cookie-consent-trigger"
          aria-label={t('title')}
          onClick={handleOpenPreferences}
          className="cookie-consent__trigger enter-view"
          title={t('title')}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
            <path d="M8.5 8.5v.01" />
            <path d="M16 15.5v.01" />
            <path d="M12 12v.01" />
            <path d="M11 17v.01" />
            <path d="M7 14v.01" />
          </svg>
        </button>
  ) : null;
}

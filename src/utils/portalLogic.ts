import type { AppStatus, NyxvionApp } from '../data/apps';

export type AppFilterStatus = 'all' | AppStatus;

export interface AppFilterOptions {
  status: AppFilterStatus;
  query: string;
}

export interface AppCounts {
  all: number;
  active: number;
  upcoming: number;
}

export type ContactTopic = 'tool_idea' | 'feedback' | 'contact';

export interface ContactFormValues {
  topic: ContactTopic;
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function normalizeTurkish(value: string): string {
  return value.trim().toLocaleLowerCase('tr-TR');
}

export function filterApps(apps: NyxvionApp[], options: AppFilterOptions): NyxvionApp[] {
  const normalizedQuery = normalizeTurkish(options.query);

  return apps.filter((app) => {
    if (options.status !== 'all' && app.status !== options.status) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      app.name,
      app.subdomain,
      app.category,
      app.tagline,
      app.description,
      app.statusLabel,
      ...app.highlights,
    ]
      .map(normalizeTurkish)
      .join(' ');

    return haystack.includes(normalizedQuery);
  });
}

export function getAppCounts(apps: NyxvionApp[]): AppCounts {
  let active = 0;
  let upcoming = 0;

  for (const app of apps) {
    if (app.status === 'active') active += 1;
    if (app.status === 'upcoming') upcoming += 1;
  }

  return {
    all: apps.length,
    active,
    upcoming,
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Lütfen en az 2 karakterlik adınızı yazın.';
  }

  if (!trimmedEmail) {
    errors.email = 'Lütfen e-posta adresinizi girin.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Lütfen geçerli bir e-posta adresi girin.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Lütfen en az 10 karakterlik açıklayıcı bir mesaj yazın.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

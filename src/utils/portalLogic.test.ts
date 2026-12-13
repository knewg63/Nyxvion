import test from 'node:test';
import assert from 'node:assert/strict';
import { NYXVION_APPS } from '../data/apps';
import { filterApps, getAppCounts, validateContactForm } from './portalLogic';

test('getAppCounts reflects Decks-only catalog', () => {
  const counts = getAppCounts(NYXVION_APPS);
  assert.equal(counts.all, 1);
  assert.equal(counts.active, 1);
  assert.equal(counts.upcoming, 0);
});

test('filterApps filters Nyxvion Decks accurately by status and Turkish query', () => {
  const activeApps = filterApps(NYXVION_APPS, { status: 'active', query: '' });
  assert.equal(activeApps.length, 1);
  assert.equal(activeApps[0].id, 'decks');

  const upcomingApps = filterApps(NYXVION_APPS, { status: 'upcoming', query: '' });
  assert.equal(upcomingApps.length, 0);

  const subdomainMatch = filterApps(NYXVION_APPS, {
    status: 'all',
    query: 'deck.nyxvion.com',
  });
  assert.equal(subdomainMatch.length, 1);
  assert.equal(subdomainMatch[0].id, 'decks');

  const turkishMatch = filterApps(NYXVION_APPS, {
    status: 'all',
    query: 'İkinci Ekran',
  });
  assert.equal(turkishMatch.length, 1);
  assert.equal(turkishMatch[0].id, 'decks');

  const noMatch = filterApps(NYXVION_APPS, {
    status: 'all',
    query: 'olmayan-uygulama',
  });
  assert.equal(noMatch.length, 0);
});

test('validateContactForm enforces required fields and email format', () => {
  const emptyResult = validateContactForm({
    topic: 'tool_idea',
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const invalidEmail = validateContactForm({
    topic: 'feedback',
    name: 'Deniz',
    email: 'deniz-at-nyxvion',
    subject: 'deck.nyxvion.com',
    message: 'Makro deck deneyimi oldukça akıcı çalışıyor.',
  });
  assert.equal(invalidEmail.valid, false);
  assert.ok(invalidEmail.errors.email);

  const validResult = validateContactForm({
    topic: 'contact',
    name: 'Deniz Kaya',
    email: 'deniz@nyxvion.com',
    subject: 'deck.nyxvion.com',
    message: 'Yeni makro profili şablonları hakkında geri bildirim paylaşmak istiyorum.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

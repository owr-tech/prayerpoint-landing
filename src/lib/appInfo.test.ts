import { describe, expect, it } from 'vitest';
import { parseAppInfo } from './appInfo';

const RAW = `---
title: PrayerPoint
tagline: A calmer way to pray.
ctaLabel: Join the waitlist
---

## Features
- Daily reminders
- Private prayer wall

## About
We are building a quieter place to pray.
`;

describe('parseAppInfo', () => {
  it('reads frontmatter scalars', () => {
    expect(parseAppInfo(RAW)).toMatchObject({
      title: 'PrayerPoint',
      tagline: 'A calmer way to pray.',
      ctaLabel: 'Join the waitlist',
    });
  });

  it('collects feature bullets under ## Features', () => {
    expect(parseAppInfo(RAW).features).toEqual(['Daily reminders', 'Private prayer wall']);
  });

  it('falls back to defaults for missing values', () => {
    const info = parseAppInfo('');
    expect(info.title).toBe('PrayerPoint');
    expect(info.tagline).toBe('A calmer way to pray every day.');
    expect(info.features).toEqual([]);
    expect(info.about).toEqual([]);
  });
});

export interface AppInfo {
  title: string;
  tagline: string;
  ctaLabel: string;
  features: string[];
  about: string[];
}

const DEFAULTS = {
  title: 'PrayerPoint',
  tagline: 'A calmer way to pray every day.',
  ctaLabel: 'Join the waitlist',
};

export function parseAppInfo(raw: string): AppInfo {
  const result: AppInfo = { ...DEFAULTS, features: [], about: [] };
  let inFrontmatter = false;
  let seenFrontmatter = false;
  let section: 'features' | 'about' | null = null;

  for (const line of raw.replace(/\r\n/g, '\n').split('\n')) {
    const trimmed = line.trim();
    if (trimmed === '---') {
      if (!seenFrontmatter && !inFrontmatter) {
        seenFrontmatter = true;
        inFrontmatter = true;
      } else if (inFrontmatter) {
        inFrontmatter = false;
      }
      continue;
    }
    if (inFrontmatter) {
      const match = /^(\w+)\s*:\s*(.+)$/.exec(trimmed);
      if (match && (match[1] === 'title' || match[1] === 'tagline' || match[1] === 'ctaLabel')) {
        result[match[1]] = match[2].trim();
      }
      continue;
    }
    if (trimmed.startsWith('## ')) {
      const heading = trimmed.slice(3).trim().toLowerCase();
      section = heading === 'features' ? 'features' : heading === 'about' ? 'about' : null;
      continue;
    }
    if (!trimmed || section === null) continue;
    if (section === 'features' && trimmed.startsWith('- ')) {
      result.features.push(trimmed.slice(2).trim());
    } else if (section === 'about') {
      result.about.push(trimmed);
    }
  }
  return result;
}

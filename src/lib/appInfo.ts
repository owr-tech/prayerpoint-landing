export interface AppInfo {
  title: string;
  tagline: string;
  ctaLabel: string;
  copy: Record<string, string>;
  features: string[];
  about: string[];
  values: Array<{ title: string; body: string }>;
}

const DEFAULTS = {
  title: 'Prayerpoint',
  tagline: 'Prier, Évangéliser, Créer',
  ctaLabel: 'Rejoindre la liste',
};

export function parseAppInfo(raw: string): AppInfo {
  const result: AppInfo = { ...DEFAULTS, copy: {}, features: [], about: [], values: [] };
  let inFrontmatter = false;
  let seenFrontmatter = false;
  let section: 'features' | 'about' | 'values' | null = null;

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
      const match = /^([A-Za-z][\w-]*)\s*:\s*(.+)$/.exec(trimmed);
      if (match) {
        const key = match[1];
        const value = match[2].trim();
        result.copy[key] = value;
        if (key === 'title') result.title = value;
        if (key === 'tagline') result.tagline = value;
        if (key === 'ctaLabel') result.ctaLabel = value;
      }
      continue;
    }
    if (trimmed.startsWith('## ')) {
      const heading = trimmed.slice(3).trim().toLowerCase();
      section = heading === 'features' ? 'features'
        : heading === 'about' ? 'about'
        : heading === 'valeurs' || heading === 'values' ? 'values'
        : null;
      continue;
    }
    if (!trimmed || section === null) continue;
    if (section === 'features' && trimmed.startsWith('- ')) {
      result.features.push(trimmed.slice(2).trim());
    } else if (section === 'about') {
      result.about.push(trimmed);
    } else if (section === 'values' && trimmed.startsWith('- ')) {
      const item = trimmed.slice(2).trim();
      const separator = item.indexOf(' :: ');
      if (separator > 0) {
        result.values.push({
          title: item.slice(0, separator).trim(),
          body: item.slice(separator + 4).trim(),
        });
      }
    }
  }
  return result;
}

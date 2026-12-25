// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { firstActionCard, needsFirstAction } from '../../plus/js/dashboard.js';

describe('the first action dashboard card', () => {
  const me = { longest_streak: 0, last_active_day: null };
  const progress = { score: 0, total_highlights: 0, last_content_id: null };
  it('shows only with a confirmed zero-activity account', () => {
    expect(needsFirstAction(me, progress)).toBe(true);
    expect(needsFirstAction(me, {})).toBe(false);
    expect(needsFirstAction(me, { ...progress, total_highlights: 1 })).toBe(false);
    expect(needsFirstAction(me, { ...progress, score: 50 })).toBe(false);
    expect(needsFirstAction({ ...me, longest_streak: 4 }, progress)).toBe(false);
  });
  it('uses the real sample article and the existing free pathway, not a premium destination', () => {
    const card = firstActionCard();
    const [article, pathway] = card.querySelectorAll('a');
    expect(article.getAttribute('href')).toBe('/chairside/chairside-5.html');
    expect(pathway.getAttribute('href')).toBe('/plus/pathway.html?id=evidence-literacy');
    expect(card.textContent).toContain('از همین‌جا شروع کن');
  });
});

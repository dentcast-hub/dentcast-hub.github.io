// @vitest-environment jsdom
// The shipped account header and episode clip control use the SAME real API
// module; no production requests. Model a 503 followed by a confirmed /me.
import { beforeEach, describe, expect, it, vi } from 'vitest';

let loginOpened = 0;
vi.mock('/plus/js/login-modal.js', () => ({
  openLoginModal: () => { loginOpened++; return Promise.resolve(null); },
  openOrgNotice: () => {}, openNameGate: async ({ user }: { user: unknown }) => user,
  nameIsChosen: () => true,
}));
vi.mock('/plus/js/tour.js', () => ({
  startTour: () => {}, maybeOfferTour: () => {}, tourMenuAvailable: () => false, initTourAutostart: () => {},
}));
vi.mock('/plus/js/notif-prompt.js', () => ({ maybeShowNotifPrompt: () => false }));
vi.mock('/plus/js/push.js', () => ({ healPushSubscription: async () => {} }));
vi.mock('/plus/js/premium-popup.js', () => ({ maybeShowPremiumPopup: () => {} }));
vi.mock('/plus/js/notices.js', () => ({ renderNotices: async () => {}, NOTICES_SEEN_EVENT: 'dcp:notices-seen' }));
vi.mock('/plus/js/achievements.js', () => ({ maybeCelebrate: async () => {}, ACHIEVEMENTS_SEEN_EVENT: 'dcp:achievements-seen' }));
vi.mock('/plus/js/library-gate.js', () => ({ installLibraryGate: () => {} }));
vi.mock('/plus/js/page-back.js', () => ({ wirePageBack: () => {} }));

const user = { id: 'local-synthetic-user', display_name: 'آزمایشی', tier: 'premium', settings: {} };
const tick = () => new Promise((r) => setTimeout(r, 0));
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });
let mode = 503;
let seenMe = 0;
beforeEach(() => {
  vi.resetModules();
  mode = 503; seenMe = 0; loginOpened = 0;
  sessionStorage.clear(); localStorage.clear();
  localStorage.setItem('dcp:signed-in', '1');
  (window as any).DENTCAST_PLUS = { apiBases: ['https://api.synthetic.test'] };
  delete (window as any).dcpHeaderStatus;
  delete (window as any).dcpHeaderUser;
  history.replaceState(null, '', '/episodes/episode-10.html');
  document.body.innerHTML = '<header class="dc-topbar"><div class="dc-topbar-actions"></div></header>' +
    '<div class="ep-player-wrap"><audio id="ep-audio"></audio><input id="ep-seek" type="range"></div>';
  globalThis.fetch = vi.fn(async (url: string) => {
    if (url.endsWith('/health')) return json(200, {});
    if (url.endsWith('/me')) {
      seenMe++;
      return mode === 200 ? json(200, user) : json(mode, { error: 'test_outage' });
    }
    if (url.includes('/clips')) return json(200, { clips: [] });
    return json(404, {});
  }) as any;
});
describe('same-page account and episode 10 recovery', () => {
  it('keeps the session unknown on 503, then starts the clip and updates the header together', async () => {
    const { initHeader } = await import('/plus/js/header.js');
    const { mountClipControl } = await import('/plus/js/clips.js');
    const { meStatus } = await import('/plus/js/api.js');
    const audio = document.getElementById('ep-audio') as HTMLAudioElement;
    Object.defineProperty(audio, 'currentTime', { value: 20, writable: true });
    const control = mountClipControl({ audioEl: audio, contentId: 'episodes/episode-10', host: document.querySelector('.ep-player-wrap') });
    await initHeader(); await tick();
    const button = document.querySelector('.dcp-clip-btn') as HTMLButtonElement;
    expect(meStatus()).toBe('error');
    expect(document.querySelector('.dcp-person-btn.is-unknown')).toBeTruthy();
    expect(document.querySelector('.dcp-person-btn.is-guest')).toBeNull();
    expect(localStorage.getItem('dcp:signed-in')).toBe('1');
    button.click(); await tick(); await tick();
    expect(loginOpened).toBe(0);
    expect(button.classList.contains('is-rec')).toBe(false);
    expect(document.querySelector('.dcp-cl-toast')!.textContent).toContain('ارتباط با حساب برقرار نشد');
    const before = seenMe;
    mode = 200;
    button.click(); await tick(); await tick();
    expect(seenMe).toBe(before+1);
    expect(meStatus()).toBe('user');
    expect(loginOpened).toBe(0);
    expect(button.classList.contains('is-rec')).toBe(true);
    expect(document.querySelector('.dcp-person-btn.is-user')).toBeTruthy();
    expect((window as any).dcpHeaderUser).toEqual({ name: 'آزمایشی', premium: true });
    control.retarget('episodes/episode-11');
  });
});

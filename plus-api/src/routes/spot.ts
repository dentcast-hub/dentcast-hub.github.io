import type { FastifyInstance } from 'fastify';
import { spotCampaign, spotControls } from '../services/spot-controls.js';
import { spotSheets } from '../services/spot-sheets.js';

// Public settings only. No identity, payment, token, or write operation here.
export async function spotRoutes(app: FastifyInstance): Promise<void> {
  app.get('/spot/config', async () => {
    const [slots, campaign, sheets] = await Promise.all([spotControls(), spotCampaign(), spotSheets()]);
    // `sheets` only when the panel saved a list; absent = the published one stands.
    return { slots, ...(campaign ? { campaign: { sessions: campaign } } : {}), ...(sheets ? { sheets } : {}) };
  });
}

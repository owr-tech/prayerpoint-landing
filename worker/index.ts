import {
  createD1WaitlistStore,
  handleApiRequest,
  jsonResponse,
  type WorkerEnvLike,
} from '../src/server/waitlist-api';

/**
 * Single Cloudflare Worker: serves the Vite-built assets in ./dist and handles
 * the waitlist API backed by D1. `/api/*` is routed here first by the
 * `assets.run_worker_first` rule in wrangler.jsonc.
 */
const worker = {
  async fetch(request: Request, env: WorkerEnvLike): Promise<Response> {
    try {
      const { pathname } = new URL(request.url);
      if (pathname.startsWith('/api/')) {
        return await handleApiRequest(request, createD1WaitlistStore(env.DB));
      }
      return await env.ASSETS.fetch(request);
    } catch {
      return jsonResponse(500, { error: 'Please try again later.' });
    }
  },
};

export default worker;

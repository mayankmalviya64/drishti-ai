// Runs Drishti AI on Cloudflare: the page files come from .site/ (made by
// scripts/build-site.mjs) and every /api/... address goes to its file in api/.
import * as ask from './api/ask.js';
import * as connect from './api/connect.js';
import * as email from './api/email.js';
import * as health from './api/health.js';
import * as notify from './api/notify.js';
import * as run from './api/run.js';
import * as scenario from './api/scenario.js';
import * as situation from './api/situation.js';
import * as state from './api/state.js';
import * as telegram from './api/telegram.js';

const ROUTES = { ask, connect, email, health, notify, run, scenario, situation, state, telegram };

export default {
  async fetch(request) {
    const name = new URL(request.url).pathname.match(/^\/api\/([a-z]+)$/)?.[1];
    const route = name && Object.hasOwn(ROUTES, name) ? ROUTES[name] : null;
    if (!route) return new Response('Not found', { status: 404 });
    const handler = ['GET', 'POST', 'OPTIONS'].includes(request.method) && route[request.method];
    if (!handler) return new Response('Method not allowed', { status: 405 });
    return handler(request);
  },
};

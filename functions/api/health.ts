import type { Env } from '../_lib/types';
import { listSources } from '../_lib/sources';
import { jsonResponse } from '../_lib/cache';

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const sources = listSources(context.env);
  const enabledCount = sources.filter((s) => s.enabled).length;

  return jsonResponse(
    {
      ok: true,
      service: 'openpichub-edge-api',
      timestamp: new Date().toISOString(),
      enabledSources: enabledCount,
      totalSources: sources.length,
    },
    200,
    { 'Cache-Control': 'public, max-age=60' }
  );
};

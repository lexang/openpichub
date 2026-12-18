import type { Env } from '../_lib/types';
import { listSources } from '../_lib/sources';
import { jsonResponse } from '../_lib/cache';

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const sources = listSources(context.env);
  return jsonResponse(
    {
      sources,
      enabledCount: sources.filter((s) => s.enabled).length,
    },
    200,
    { 'Cache-Control': 'public, max-age=300, s-maxage=600' }
  );
};

import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { getRouteSeoMeta, RouteSeoMeta } from './utils/seo';

export function renderRoute(url: string): { html: string; seo: RouteSeoMeta } {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
  const seo = getRouteSeoMeta(url);
  return { html, seo };
}

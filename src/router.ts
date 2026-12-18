// ページと URL の対応（例：…/NeoKawasou/news）
// ページの一覧は src/data/routes.json。ビルド時の scripts/postbuild-routes.mjs も同じ一覧を使う
import ROUTES from './data/routes.json'
import { Page } from './types/page'

const BASE = import.meta.env.BASE_URL // '/NeoKawasou/'

export type Location = { page: Page; newsId: string | null }

// ページの URL を作る。例：pathFor('news') → '/NeoKawasou/news/'
//   お知らせの記事は '/NeoKawasou/news/2026-11-23'
export function pathFor(page: Page, newsId?: string | null): string {
  if (page === 'newsDetail' && newsId) return `${BASE}news/${encodeURIComponent(newsId)}`
  const route = ROUTES.routes.find((r) => r.page === page)
  return route && route.path ? `${BASE}${route.path}/` : BASE
}

// 今の URL から、どのページかを読み取る
export function parseLocation(): Location {
  const { pathname, hash } = window.location

  // 前の特典ページの URL（…/#/special）と、QRコードの入口（…/qr/）は特典ページへ
  if (hash === '#/special' || /\/qr\/?$/.test(pathname)) {
    history.replaceState(null, '', pathFor('special'))
    return { page: 'special', newsId: null }
  }

  const rest = decodeURIComponent(pathname.startsWith(BASE) ? pathname.slice(BASE.length) : '').replace(/\/+$/, '')

  // お知らせの記事：news/2026-11-23
  if (rest.startsWith('news/')) return { page: 'newsDetail', newsId: rest.slice('news/'.length) }

  const route = ROUTES.routes.find((r) => r.path === rest)
  if (route) return { page: route.page as Page, newsId: null }

  // 知らない URL はトップへ
  history.replaceState(null, '', BASE)
  return { page: 'home', newsId: null }
}

// ブラウザのタブに出るページ名
export function titleFor(page: Page): string {
  const route = ROUTES.routes.find((r) => r.page === (page === 'newsDetail' ? 'news' : page))
  return route?.title ?? ROUTES.routes[0].title
}

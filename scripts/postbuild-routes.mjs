// npm run build の後に自動で動く。
// GitHub Pages はページごとのファイルがないと「見つかりません」になるので、
// docs/index.html をもとに、ページごとのファイル（docs/news/index.html など）を作る。
// それぞれにページ名・説明・URL を入れて、検索結果や SNS のカードにもページごとの情報が出るようにする。
//
// ・ページの一覧は src/data/routes.json（サイトの切り替えと同じもの）
// ・お知らせの記事（news/2026-11-23 など）は数が変わるので、docs/404.html で受けてサイトが表示する
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

// OUT_DIR は確認用（ふだんは docs）
const OUT = process.env.OUT_DIR ?? 'docs'
const { site, routes } = JSON.parse(readFileSync('src/data/routes.json', 'utf8'))
const base = readFileSync(`${OUT}/index.html`, 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// head の中の決まったタグを、ページごとの値に置き換える（見つからなければ止める）
function replaceTag(html, pattern, value, label) {
  if (!pattern.test(html)) throw new Error(`index.html に ${label} が見つかりません`)
  return html.replace(pattern, value)
}

function pageHtml({ path, title, description, noindex }) {
  const url = path ? `${site}${path}/` : site
  let html = base
  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`, '<title>')
  html = replaceTag(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`, 'og:title')
  html = replaceTag(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'canonical')
  html = replaceTag(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url')
  if (description) {
    html = replaceTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`, 'description')
    html = replaceTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`, 'og:description')
  }
  if (noindex) html = html.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />')
  return html
}

let made = 0
for (const r of routes) {
  if (!r.path) continue // トップは docs/index.html のまま
  mkdirSync(`${OUT}/${r.path}`, { recursive: true })
  writeFileSync(`${OUT}/${r.path}/index.html`, pageHtml(r))
  made++
}

// お知らせの記事など、ファイルのない URL 用。中身はトップと同じで、サイトが URL を見てページを出す
writeFileSync(`${OUT}/404.html`, pageHtml({ path: '', title: routes[0].title, noindex: true }))

console.log(`ページごとのファイルを作りました（${made}ページ＋404.html）`)

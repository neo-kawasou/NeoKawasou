import './style.css'
import { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'

import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { CurtainIntro } from './components/CurtainIntro'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Next from './pages/Next'
import { News } from './pages/News'
import { NewsDetail } from './pages/NewsDetail'
import Special from './pages/Special'
import { Page } from './types/page'
import { Location, parseLocation, pathFor, titleFor } from './router'

// 「戻る」で前のページに戻ったとき、スクロール位置はこちらで戻す
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

function App() {
  const [loc, setLoc] = useState<Location>(parseLocation)
  const { page, newsId } = loc

  // ブラウザの「戻る」「進む」：URL からページを読み直し、そのページで見ていた位置に戻す
  useEffect(() => {
    const onPop = () => {
      setLoc(parseLocation())
      const y = (history.state as { scroll?: number } | null)?.scroll ?? 0
      // 画面が描き変わってからスクロールする
      requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  // ページを切り替える：URL を変えて履歴に残し、一番上から表示する
  const go = useCallback((next: Page, id: string | null = null) => {
    const url = pathFor(next, id)
    if (url !== window.location.pathname) {
      // 今のページで見ていた位置を覚えておく（「戻る」で使う）
      history.replaceState({ ...(history.state ?? {}), scroll: window.scrollY }, '')
      history.pushState({ scroll: 0 }, '', url)
    }
    setLoc({ page: next, newsId: id })
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  const navigate = useCallback((next: Page) => go(next), [go])
  const openNews = useCallback((id: string) => go('newsDetail', id), [go])

  // ブラウザのタブのページ名（記事ページは NewsDetail が記事名に変える）
  useEffect(() => {
    if (page !== 'newsDetail') document.title = titleFor(page)
  }, [page])

  let content
  switch (page) {
    case 'about':
      content = <About onNavigate={navigate} />
      break
    case 'contact':
      content = <Contact onNavigate={navigate} />
      break
    case 'next':
      content = <Next onNavigate={navigate} />
      break
    case 'news':
      content = <News onSelectNews={openNews} onNavigate={navigate} />
      break
    case 'newsDetail':
      content = newsId && (
        <NewsDetail id={newsId} onBack={() => navigate('news')} onSelectNews={openNews} onNavigate={navigate} />
      )
      break
    case 'special':
      content = <Special onNavigate={navigate} />
      break
    default:
      content = <Home onNavigate={navigate} onSelectNews={openNews} />
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header activePage={page === 'newsDetail' ? 'news' : page} onNavigate={navigate} />
      <main className="flex-1">{content}</main>
      <Footer onNavigate={navigate} compact={page !== 'home'} />
      {/* 初めて開いたときの緞帳 */}
      <CurtainIntro />
    </div>
  )
}

createRoot(document.getElementById('app')!).render(<App />)

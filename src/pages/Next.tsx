import { useCallback, useState } from 'react'
import { Breadcrumb } from '../components/ui'
import { ImageViewer } from '../components/ImageViewer'
import { contentToHtml } from '../data/newsSheet'
import { NEXT_STAGE as S } from '../data/site'
import { Page } from '../types/page'

type Props = {
  onNavigate: (page: Page) => void
}

// [ ] で囲まれた仮の文字かどうか（地図などは決まるまで出さない）
const isPlaceholder = (text: string) => text.trim().startsWith('[')

function Eyebrow({ children }: { children: string }) {
  return <p className="eyebrow text-curtain">{children}</p>
}

function Heading({ children }: { children: string }) {
  return <h2 className="mt-2 font-display text-[24px] md:text-[28px]">{children}</h2>
}

// チケット予約ボタン（URLが空の間は「準備中」）
function TicketButton({ className = '' }: { className?: string }) {
  if (!S.ticketUrl) {
    return (
      <span className={`inline-flex items-center justify-center rounded-full bg-ink/20 px-6 py-3.5 text-[13px] font-bold text-ink/60 ${className}`}>
        チケット予約は準備中です
      </span>
    )
  }
  return (
    <a
      href={S.ticketUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-3 rounded-full bg-curtain px-6 py-3.5 text-[13px] font-bold text-paper hover:brightness-110 transition ${className}`}
    >
      チケットを予約する <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
    </a>
  )
}

export default function Next({ onNavigate }: Props) {
  const [zoomed, setZoomed] = useState<string | null>(null)
  const closeZoom = useCallback(() => setZoomed(null), [])
  const showMap = !isPlaceholder(S.access.address)
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(S.access.mapQuery)}&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(S.access.mapQuery)}`

  return (
    <>
      <Breadcrumb current="次回公演" onHome={() => onNavigate('home')} />

      {/* ---------- チケット風の大きいカード ---------- */}
      <section className="container-site pt-6 pb-12 md:pt-8 md:pb-16">
        <div className="flex flex-col-reverse overflow-hidden rounded-md border border-ink bg-paper shadow-[6px_6px_0_0_#1c1a17] md:flex-row md:shadow-[8px_8px_0_0_#1c1a17]">
          {/* 左：公演情報 */}
          <div className="flex-1 px-5 py-7 md:px-10 md:py-10">
            <div className="flex items-center gap-3">
              <span className="eyebrow text-curtain">NEXT STAGE</span>
              <span className="-rotate-2 border border-ink bg-paper px-2.5 py-1 text-[11px] font-bold shadow-[1px_1px_0_0_#1c1a17]">
                <span className="hidden md:inline">{S.label}</span>
                <span className="md:hidden">{S.labelShort}</span>
              </span>
            </div>

            <h1 className="mt-5 font-display text-[36px] md:text-[48px] leading-[1.15]">
              {S.titleLines[0]}
              <br />
              {/* 2行目に色の帯 */}
              <span className="bg-[linear-gradient(transparent_45%,#f0c4bd_45%)] px-1 -mx-1">{S.titleLines[1]}</span>
            </h1>
            {S.subtitle && <p className="mt-2 text-[13px] font-bold text-ink/60 md:text-[14px]">{S.subtitle}</p>}

            <dl className="mt-6 border-t border-dashed border-ink/60 text-[14px]">
              <div className="flex items-baseline gap-6 border-b border-dashed border-ink/60 py-3.5">
                <dt className="w-10 shrink-0 text-[12px] font-bold text-curtain">日時</dt>
                <dd className="font-bold">
                  <span className="hidden md:inline">{S.date}</span>
                  <span className="md:hidden">{S.dateShort}</span>
                </dd>
              </div>
              <div className="flex items-baseline gap-6 border-b border-dashed border-ink/60 py-3.5">
                <dt className="w-10 shrink-0 text-[12px] font-bold text-curtain">会場</dt>
                <dd className="font-bold">{S.venue}</dd>
              </div>
            </dl>

            <TicketButton className="mt-7 hidden md:inline-flex" />
          </div>

          {/* 右（スマホでは上）：ADMIT ONE とキービジュアル */}
          {/* PC では「ADMIT ONE」と画像のまとまりを、欄の上下の真ん中に置く（上下の余白をそろえる） */}
          <div className="border-b border-dashed border-ink bg-cream px-8 py-6 md:flex md:w-[270px] md:shrink-0 md:flex-col md:justify-center md:border-b-0 md:border-l-2 md:py-8">
            <p className="text-center font-mono text-[11px] tracking-[0.35em]">ADMIT ONE</p>
            <button
              onClick={() => setZoomed(S.keyVisual)}
              className="mx-auto mt-4 block w-[60%] rotate-[1.5deg] border border-ink bg-sand cursor-zoom-in md:w-full"
              aria-label="キービジュアルを拡大"
            >
              <img src={S.keyVisual} alt={S.titleLines.join('')} className="block w-full" />
            </button>
          </div>
        </div>

        {/* スマホ：予約ボタンとページ内リンク */}
        <div className="md:hidden">
          <TicketButton className="mt-6 flex w-full py-4" />
          <div className="mt-5 flex flex-wrap gap-2">
            {/* URL の # を変えるとページ切り替えと混ざるので、スクロールだけで移動する */}
            {[
              ['演目', 'program'],
              ['タイムテーブル', 'schedule'],
              ...(S.prices.length > 0 ? [['料金', 'price']] : []),
              ...(S.perk ? [['特典', 'perk']] : []),
              ['会場', 'access'],
            ].map(([label, id]) => (
              <button
                key={id}
                type="button"
                onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="rounded-full border border-ink px-4 py-2 text-[12px] font-bold"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 演目 ---------- */}
      <section id="program" className="scroll-mt-20 border-t border-ink/40 bg-paper">
        <div className="container-site py-12 md:flex md:gap-12 md:py-16">
          <div className="md:w-[180px] md:shrink-0">
            <Eyebrow>PROGRAM</Eyebrow>
            <Heading>演目</Heading>
          </div>
          <ol className="mt-6 flex-1 border-t border-ink md:mt-1">
            {S.programs.map((p, i) => (
              <li key={i} className="flex gap-4 border-b border-dashed border-ink/40 py-6 md:gap-6">
                <span className="font-display text-[22px] leading-none text-curtain md:text-[26px]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <h3 className="whitespace-pre-line font-display text-[18px] leading-snug md:text-[20px]">{p.title}</h3>
                  {p.credit && <p className="mt-1.5 text-[12px] font-bold text-ink/60">{p.credit}</p>}
                  {p.text && <p className="mt-3 text-sm leading-loose text-ink/80 whitespace-pre-line">{p.text}</p>}
                </div>
              </li>
            ))}
            {/* 演目が空 [] のときは COMING SOON */}
            {S.programs.length === 0 && (
              <li className="border-b border-dashed border-ink/40 py-10 text-center font-display text-[24px] tracking-wider text-ink/30 md:text-[28px]">
                COMING SOON
              </li>
            )}
          </ol>
        </div>
      </section>

      {/* ---------- タイムテーブル ---------- */}
      <section id="schedule" className="scroll-mt-20 border-t border-ink/40">
        <div className="container-site py-12 md:py-16">
          <Eyebrow>SCHEDULE</Eyebrow>
          <Heading>タイムテーブル</Heading>

          {/* 1日だけのとき：横幅いっぱいの1枚のカードで、日付を大きく見せる */}
          {S.schedule.length === 1 ? (
            <div className="mt-7 flex flex-col overflow-hidden rounded-md border border-ink bg-paper sm:flex-row">
              {/* 左：大きい日付 */}
              <div className="flex items-baseline gap-3 bg-ink px-6 py-6 text-paper sm:w-[260px] sm:shrink-0 sm:flex-col sm:items-start sm:justify-center sm:gap-1 sm:px-8 sm:py-8">
                <span className="font-mono text-[11px] tracking-[0.3em] text-mustard">ONE DAY ONLY</span>
                <span className="font-display text-[40px] leading-none md:text-[52px]">{S.schedule[0].date}</span>
                <span className="text-[13px] font-bold">{S.schedule[0].weekday}</span>
              </div>
              {/* 右：開演時間・開場・上演時間 */}
              <div className="flex-1 px-6 py-5 sm:px-8 sm:py-7">
                <ul>
                  {S.schedule[0].times.map((t, j) => (
                    <li key={j} className="border-b border-dashed border-ink/30 pb-3 font-mono text-[22px] md:text-[26px]">
                      {t}
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 space-y-2 text-[13px]">
                  <div className="flex gap-4">
                    <dt className="w-10 shrink-0 font-bold text-curtain">開場</dt>
                    <dd className="text-ink/80">{S.doorsOpen}</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="w-10 shrink-0 font-bold text-curtain">上演</dt>
                    <dd className="text-ink/80">{S.duration.replace(/^上演時間[:：]\s*/, '')}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ) : (
          <div className="mt-7 grid gap-4 md:grid-cols-2 md:gap-5">
            {S.schedule.map((day, i) => (
              <div key={day.date} className="overflow-hidden rounded-md border border-ink bg-paper">
                <div className={`flex items-baseline gap-2 px-5 py-4 text-paper ${i % 2 === 0 ? 'bg-ink' : 'bg-curtain'}`}>
                  <span className="font-display text-[24px] md:text-[26px]">{day.date}</span>
                  <span className="text-[12px] font-bold">
                    <span className="hidden md:inline">{day.weekday}</span>
                    <span className="md:hidden">{day.short}</span>
                  </span>
                </div>
                <ul className="px-5">
                  {day.times.map((t, j) => (
                    <li key={j} className="flex items-center justify-between border-b border-dashed border-ink/30 py-3.5 last:border-b-0">
                      <span className="font-mono text-[15px]">{t}</span>
                      <span className="hidden md:inline text-[11px] text-ink/60">{S.doorsOpen}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          )}

          {/* 2日以上のときだけ、カードの下に上演時間などを書く（1日のときはカードの中に入れている） */}
          {S.schedule.length > 1 && (
            <p className="mt-5 text-[12px] text-ink/70">
              <span className="hidden md:inline">{S.duration}</span>
              <span className="md:hidden">{S.doorsOpen}／{S.duration}</span>
            </p>
          )}
        </div>
      </section>

      {/* ---------- 料金（特典の欄と同じ形：黒い背景にチケット形のカード） ---------- */}
      {S.prices.length > 0 && (
        <section id="price" className="scroll-mt-20 border-t border-ink/40 bg-ink text-paper">
          <div className="container-site py-12 md:flex md:gap-12 md:py-16">
            <div className="md:w-[180px] md:shrink-0">
              <p className="eyebrow text-mustard">TICKET</p>
              <h2 className="mt-2 font-display text-[24px] md:text-[28px]">料金</h2>
            </div>

            <div className="mt-6 flex-1 md:mt-1">
              <div className="flex overflow-hidden rounded-md border border-paper/80 bg-paper text-ink shadow-[5px_5px_0_0_#e8b84a]">
                <div className="flex-1 px-5 py-6 md:px-7">
                  <h3 className="font-display text-[20px] md:text-[22px]">チケット</h3>
                  <ul className="mt-4 border-t border-dashed border-ink/50">
                    {S.prices.map((p) => (
                      <li key={p.name} className="flex items-baseline gap-3 border-b border-dashed border-ink/50 py-3">
                        <span className="text-curtain" aria-hidden>◆</span>
                        <span className="flex-1 text-[14px] font-bold">{p.name}</span>
                        <span className="font-mono text-[13px] font-bold text-ink/80">{p.price}</span>
                      </li>
                    ))}
                  </ul>
                  <TicketButton className="mt-6" />
                </div>
                {/* 右端の半券（スマホでは隠す） */}
                <div className="hidden w-[90px] shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-ink bg-cream sm:flex">
                  <span className="font-mono text-[10px] tracking-[0.3em] [writing-mode:vertical-rl]">ADMIT ONE</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- 特典（応援チケット） ---------- */}
      {S.perk && (
        <section id="perk" className="scroll-mt-20 border-t border-ink/40 bg-ink text-paper">
          <div className="container-site py-12 md:flex md:gap-12 md:py-16">
            <div className="md:w-[180px] md:shrink-0">
              <p className="eyebrow text-mustard">SUPPORT</p>
              <h2 className="mt-2 font-display text-[24px] md:text-[28px]">特典</h2>
            </div>

            <div className="mt-6 flex-1 md:mt-1">
              <p className="text-sm leading-loose text-paper/85">{S.perk.lead}</p>

              {/* チケットの形のカード */}
              <div className="mt-7 flex overflow-hidden rounded-md border border-paper/80 bg-paper text-ink shadow-[5px_5px_0_0_#e8b84a]">
                <div className="flex-1 px-5 py-6 md:px-7">
                  <h3 className="font-display text-[20px] md:text-[22px]">{S.perk.name}</h3>

                  {/* 特典の一覧（名前と値段） */}
                  <ul className="mt-4 border-t border-dashed border-ink/50">
                    {S.perk.items.map((item) => (
                      <li
                        key={item.name}
                        className={`flex gap-3 border-b border-dashed border-ink/50 py-3 ${item.image ? 'items-center' : 'items-baseline'}`}
                      >
                        {/* 見本画像があれば小さく表示（押すと拡大）。なければ ◆ */}
                        {item.image ? (
                          <button
                            type="button"
                            onClick={() => setZoomed(item.image!)}
                            aria-label={`${item.name}の見本を拡大`}
                            className="h-14 w-14 shrink-0 overflow-hidden rounded border border-ink/40 bg-sand cursor-zoom-in md:h-16 md:w-16"
                          >
                            <img src={item.image} alt={`${item.name}の見本`} className="h-full w-full object-cover" />
                          </button>
                        ) : (
                          <span className="text-curtain" aria-hidden>◆</span>
                        )}
                        <span className="flex-1">
                          <span className="block text-[14px] font-bold">{item.name}</span>
                          {/* 1行の説明（空なら出さない） */}
                          {item.note && <span className="mt-1 block text-[12px] leading-relaxed text-ink/70">{item.note}</span>}
                        </span>
                        {item.price && <span className="font-mono text-[13px] font-bold text-ink/80">{item.price}</span>}
                      </li>
                    ))}
                  </ul>

                  {/* 全部セット：赤い帯で目立たせる */}
                  {S.perk.set && (
                    <div className="mt-4 rounded bg-curtain px-4 py-3.5 text-paper">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-display text-[17px] md:text-[18px]">{S.perk.set.name}</span>
                        {S.perk.set.price && <span className="font-display text-[17px] md:text-[18px]">{S.perk.set.price}</span>}
                      </div>
                      {S.perk.set.note && <p className="mt-1 text-[12px] text-paper/85">{S.perk.set.note}</p>}
                    </div>
                  )}
                  {S.perk.howTo && <p className="mt-4 text-[13px] leading-relaxed text-ink/75">{S.perk.howTo}</p>}
                </div>
                {/* 右端の半券（スマホでは隠す） */}
                <div className="hidden w-[90px] shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-ink bg-cream sm:flex">
                  <span className="font-mono text-[10px] tracking-[0.3em] [writing-mode:vertical-rl]">SUPPORT TICKET</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- 会場 ---------- */}
      <section id="access" className="scroll-mt-20 border-t border-ink/40 bg-paper">
        <div className="container-site py-12 md:flex md:gap-12 md:py-16">
          <div className="md:w-[260px] md:shrink-0">
            <Eyebrow>ACCESS</Eyebrow>
            <Heading>会場</Heading>
            <p className="mt-5 text-lg font-bold">{S.access.name}</p>
            {/* whitespace-pre-line：site.ts で入れた改行（\n）をそのまま表示する */}
            <p className="mt-3 text-[13px] leading-relaxed text-ink/80 whitespace-pre-line">
              {S.access.address}
              {'\n'}
              {S.access.station}
            </p>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-[12px] font-bold hover:bg-cream transition-colors"
            >
              Googleマップで開く <span aria-hidden>↗</span>
            </a>
          </div>

          <div className="mt-8 flex-1 overflow-hidden rounded-md border border-ink bg-sand md:mt-0">
            {showMap ? (
              <iframe
                title={`${S.access.name}の地図`}
                src={mapEmbed}
                className="h-[240px] w-full md:h-full md:min-h-[260px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-[200px] items-center justify-center text-xs text-ink/50 md:h-full md:min-h-[240px]">
                地図（住所が決まったら表示されます）
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- ご来場のみなさまへ ---------- */}
      {S.notes.length > 0 && (
        <section className="border-t border-ink/40">
          <div className="container-site py-12 md:py-14">
            <div className="md:mx-auto md:max-w-[700px]">
              <h2 className="font-display text-[18px]">ご来場のみなさまへ</h2>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[13px] text-ink/80">
                {S.notes.map((n) => (
                  // [文字](URL) と書くとリンクになる（お知らせと同じ書き方）
                  <li key={n} dangerouslySetInnerHTML={{ __html: contentToHtml(n, '') }} />
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <ImageViewer src={zoomed} onClose={closeZoom} />
    </>
  )
}

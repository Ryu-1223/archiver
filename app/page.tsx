const projects = [
  { title: 'Basketball Record', description: 'バスケットボールの記録を、気軽に残して振り返るためのサイト。', category: '記録', year: '2024', url: 'https://basketball-record.vercel.app', tone: 'ink' },
  { title: '専用単語帳', description: '自分だけの単語を登録して覚えるための単語帳。', category: 'ツール', year: '2026', url: 'https://senyo-tangocho.vercel.app', tone: 'sand' },
  { title: '家族の詐欺チェック', description: '怪しいメール・SMSの文面を貼り付けると、詐欺の可能性と確認手順を案内するチェッカー。', category: 'ツール', year: '2026', url: 'https://family-scam-check.vercel.app', tone: 'clay' },
  { title: 'おまかせガチャポータル', description: '各チェーン店のおまかせガチャをまとめた入口。', category: 'ガチャ', year: '2026', url: 'https://omakase-gacha-portal.vercel.app', tone: 'blue' },
  { title: '丸亀製麺おまかせガチャ', description: '丸亀製麺のメニューからランダムに組み合わせを提案するガチャ。', category: 'ガチャ', year: '2026', url: 'https://marugame-gacha-sable.vercel.app', tone: 'ink' },
  { title: '日高屋おまかせガチャ', description: '予算内で日高屋のメニューの組み合わせをランダムに提案するガチャ。', category: 'ガチャ', year: '2026', url: 'https://hidakaya-gacha.vercel.app', tone: 'sand' },
  { title: 'サイゼリヤおまかせガチャ', description: 'サイゼリヤのメニューからランダムに組み合わせを提案するガチャ。', category: 'ガチャ', year: '2026', url: 'https://saizeriya-gacha-five.vercel.app', tone: 'clay' },
  { title: '串カツ田中おまかせガチャ', description: '串カツ田中のメニューからランダムに組み合わせを提案するガチャ。', category: 'ガチャ', year: '2026', url: 'https://kushikatsu-tanaka-gacha.vercel.app', tone: 'blue' },
  { title: 'ココスおまかせガチャ', description: 'ココスのメニューからランダムに組み合わせを提案するガチャ。', category: 'ガチャ', year: '2026', url: 'https://cocos-gacha.vercel.app', tone: 'ink' },
  { title: 'CoCo壱番屋おまかせガチャ', description: 'CoCo壱番屋のメニューからランダムに組み合わせを提案するガチャ。', category: 'ガチャ', year: '2026', url: 'https://cocoichi-gacha.vercel.app', tone: 'sand' },
]

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>
}

export default function Page() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="madoromi home"><span className="brand-mark">m</span><span>madoromi</span></a>
        <nav aria-label="メインナビゲーション">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <p className="eyebrow">個人的なインターネットの記録 <span>—</span> 2024–2026</p>
        <h1>思いついたものを、<br /><em>かたちにする。</em></h1>
        <div className="hero-bottom">
          <p>AIと一緒につくった、関連性のない<br className="mobile-break" />小さなウェブサイトたち。</p>
          <a className="text-link" href="#projects">すべて見る <ArrowIcon /></a>
        </div>
      </section>

      <section className="projects-section" id="projects" aria-labelledby="projects-heading">
        <div className="section-heading"><p className="eyebrow">Selected works</p><h2 id="projects-heading">つくったもの</h2><span className="project-count">{projects.length} projects</span></div>
        <div className="project-list">
          {projects.map((project, index) => (
            <a className={`project-card ${project.tone}`} href={project.url} target="_blank" rel="noreferrer" key={project.title}>
              <div className="project-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="project-copy"><h3>{project.title}</h3><p>{project.description}</p></div>
              <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
              <ArrowIcon />
            </a>
          ))}
        </div>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-heading">
        <p className="eyebrow">A little about this place</p>
        <div><h2 id="about-heading">ジャンルも目的も<br /><em>ばらばらでいい。</em></h2><p className="about-copy">役に立つものも、そうでないものも。<br />気になったことを、気になったままに。<br />ここはそんな制作物の置き場所です。</p></div>
      </section>

      <footer><span>madoromi / 2026</span><span>made with curiosity &amp; AI</span><a href="#top">back to top ↑</a></footer>
    </main>
  )
}


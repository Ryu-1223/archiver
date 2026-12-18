// 掲載するサイト一覧。配列の順番がそのまま表示順になる
const projects = [
  { title: 'Basketball Record', description: 'バスケットボールの記録を、気軽に残して振り返るためのサイト。', url: 'https://basketball-record.vercel.app' },
  { title: '専用単語帳', description: '自分だけの単語を登録して覚えるための単語帳。', url: 'https://senyo-tangocho.vercel.app' },
  { title: 'マイ単語帳（英単語）', description: '高校・大学受験向けの英単語を、スワイプ式のカードで覚える自分専用の単語帳。スマホにアプリとして追加できる。', url: 'https://words-repository.vercel.app' },
  { title: '家族の詐欺チェック', description: '怪しいメール・SMSの文面を貼り付けると、詐欺の可能性と確認手順を案内するチェッカー。', url: 'https://family-scam-check.vercel.app' },
  { title: 'おまかせガチャポータル', description: '丸亀製麺・日高屋・サイゼリヤ・串カツ田中・ココス・CoCo壱番屋のおまかせガチャへの入口。', url: 'https://omakase-gacha-portal.vercel.app' },
]

export default function Page() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>madoromi</h1>
        <p>AIと一緒につくったウェブサイトの一覧です。</p>
      </header>

      <ul className="site-list">
        {projects.map((project) => (
          <li key={project.title}>
            {/* カード全体をリンクにして、どこを押しても開けるようにする */}
            <a className="site-card" href={project.url} target="_blank" rel="noreferrer">
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              {/* リンク先が一目で分かるようにURLをそのまま表示 */}
              <span className="site-url">{project.url.replace('https://', '')}</span>
            </a>
          </li>
        ))}
      </ul>

      <footer className="page-footer">madoromi</footer>
    </main>
  )
}

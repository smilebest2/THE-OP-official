import AudioPlaybackGuard from "./AudioPlaybackGuard";

const navItems = [
  ["01", "STORY", "#story"],
  ["02", "FILM", "#film"],
  ["03", "MUSIC", "#music"],
  ["04", "GAME風", "#game"],
  ["05", "制作日記", "/diary/"],
] as const;

export default function Home() {
  return (
    <main>
      <AudioPlaybackGuard />
      <header className="siteHeader">
        <a className="miniMark" href="#top" aria-label="THE O.P ホーム">
          THE O.P
        </a>
        <nav aria-label="メインナビゲーション">
          {navItems.map(([number, label, href]) => (
            <a key={href} href={href}>
              <span>{number}</span>{label}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <img
          className="heroPortrait"
          src="/the-op-silhouette.png"
          alt="白黒で描かれたTHE O.Pのダンディな二人のシルエット"
        />
        <div className="heroTopline" aria-hidden="true">
          <span>THE OFFICIAL SITE</span>
          <span>OSAKA / 2026</span>
        </div>
        <div className="heroCopy">
          <p className="eyebrow">SUIT. GUITAR. VOICE.</p>
          <h1 id="hero-title">
            <span>54歳、</span>
            <span>まだ夏の途中。</span>
          </h1>
          <a className="filmCta" href="#film">
            <span className="play" aria-hidden="true">▶</span>
            映画予告編を見る
          </a>
        </div>
        <div className="heroLogoWrap">
          <img src="/the-op-logo.png" alt="THE O.P" className="heroLogo" />
        </div>
        <p className="scrollHint" aria-hidden="true">SCROLL TO BEGIN</p>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>
          THE O.P — DANDYISM AFTER FIFTY — THE O.P — DANDYISM AFTER FIFTY —
        </div>
      </div>

      <section className="story section" id="story" aria-labelledby="story-title">
        <div className="sectionIndex">
          <span>01</span>
          <p>STORY / 54歳の夏</p>
        </div>
        <div className="storyBody">
          <p className="storyLead">54歳の夏、<br />難波で結成。</p>
          <div className="storyText">
            <h2 id="story-title">まだ、終われない。</h2>
            <p>
              時代の流れに思い知らされても、<br />
              瞳にキスして、歯をくいしばる。
            </p>
            <p>
              どこに向かうのか。<br />
              そんなにしてまで鳴らす理由が、まだある。
            </p>
          </div>
        </div>
      </section>

      <section className="film section darkSection" id="film" aria-labelledby="film-title">
        <div className="sectionIndex light">
          <span>02</span>
          <p>FILM / OFFICIAL TRAILER</p>
        </div>
        <div className="filmHeading">
          <h2 id="film-title">「54歳の夏」</h2>
          <p>全米が泣いた——かもしれない。<br />この夏一番の、熱い思い。</p>
        </div>
        <div className="videoFrame">
          <video controls playsInline preload="metadata" poster="/the-op-silhouette.png">
            <source src="/the-op-trailer.mp4" type="video/mp4" />
            お使いのブラウザは動画再生に対応していません。
          </video>
          <p><span>THE O.P</span><span>54歳の夏 — OFFICIAL TRAILER</span></p>
        </div>
        <div className="specialFilmHeading">
          <div>
            <p className="eyebrow">SPECIAL FILM / 2026</p>
            <h3>PSYCHEDELIC<br />TRIP PV</h3>
          </div>
          <p>ギターと声が、幾何学と波形に変わる。<br />音に反応して変容する、約1分31秒の映像作品。</p>
        </div>
        <div className="videoFrame specialFilmFrame">
          <video controls playsInline preload="metadata" poster="/psychedelic-trip-pv-poster.webp">
            <source src="/psychedelic-trip-pv.mp4" type="video/mp4" />
            お使いのブラウザは動画再生に対応していません。
          </video>
          <p><span>THE O.P</span><span>AUDIO-REACTIVE VISUAL / 01:31</span></p>
        </div>
        <div className="specialFilmHeading" id="miketsu-film">
          <div>
            <p className="eyebrow">MUSIC VIDEO / 2026</p>
            <h3>未決紛争<br />PV</h3>
          </div>
          <p>「未決紛争」の縦型ミュージックビデオ。<br />ギターと歌に合わせた、3分23秒の映像。</p>
        </div>
        <div className="videoFrame portraitFilmFrame">
          <video controls playsInline preload="metadata" poster="/miketsu-funso-pv-poster.jpg" aria-label="未決紛争のPV">
            <source src="/miketsu-funso-pv.mp4" type="video/mp4" />
            お使いのブラウザは動画再生に対応していません。
          </video>
          <p><span>THE O.P</span><span>未決紛争 — MUSIC VIDEO / 03:23</span></p>
        </div>
        <div className="specialFilmHeading mvHeading" id="hanseiki-film">
          <div><p className="eyebrow">MUSIC VIDEO / 2026</p><h3>半世紀物語</h3></div>
          <p>白い路地を抜けて、海へ。<br />半世紀生きても、結局わかんね。</p>
        </div>
        <div className="videoFrame mvFrame">
          <video controls playsInline preload="none" poster="/hanseiki.jpg" aria-label="半世紀物語のMV">
            <source src="/hanseiki.mp4" type="video/mp4" />
            お使いのブラウザは動画再生に対応していません。
          </video>
          <p><span>THE O.P</span><span>半世紀物語 — MUSIC VIDEO / 02:56</span></p>
        </div>
        <div className="specialFilmHeading mvHeading" id="mandala-film">
          <div><p className="eyebrow">MUSIC VIDEO / 2026</p><h3>曼荼羅の足音</h3></div>
          <p>ひとすじの墨が、星の群れになる。<br />ぐるり、ぐるり、またはじめから。</p>
        </div>
        <div className="videoFrame mvFrame">
          <video controls playsInline preload="none" poster="/mandala.jpg" aria-label="曼荼羅の足音のMV">
            <source src="/mandala.mp4" type="video/mp4" />
            お使いのブラウザは動画再生に対応していません。
          </video>
          <p><span>THE O.P</span><span>曼荼羅の足音 — MUSIC VIDEO / 18:30</span></p>
        </div>
        <div className="specialFilmHeading mvHeading" id="both-film">
          <div><p className="eyebrow">MUSIC VIDEO / 2026</p><h3>BOTH</h3></div>
          <p>ミラーボールの下で踊る、三つの影。<br />どっちも、両方。</p>
        </div>
        <div className="videoFrame mvFrame">
          <video controls playsInline preload="none" poster="/both.jpg" aria-label="BOTHのMV">
            <source src="/both.mp4" type="video/mp4" />
            お使いのブラウザは動画再生に対応していません。
          </video>
          <p><span>THE O.P</span><span>BOTH — MUSIC VIDEO / 03:52</span></p>
        </div>
      </section>

      <section className="music section" id="music" aria-labelledby="music-title">
        <div className="sectionIndex">
          <span>03</span>
          <p>MUSIC / THE O.P RECORDINGS</p>
        </div>
        <div className="record">
          <div className="recordArt" aria-hidden="true">
            <span>THE O.P</span>
            <div className="disc"><i /></div>
            <small>SIDE A / 2026</small>
          </div>
          <div className="trackInfo">
            <p className="eyebrow">DEBUT RECORDING</p>
            <h2 id="music-title">54歳の夏</h2>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/54-summer.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">iPhoneで録音された、二人の最初の記録。</p>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/wachugonadu-cover.png"
            alt="海岸線を走るクラシックカーを描いた、わちゅごなどぅの白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 02</span>
              <b>2026</b>
            </div>
            <p className="eyebrow">NEW RECORDING</p>
            <h3>わちゅごなどぅ</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/wachugonadu.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">Aメロ接続版 / 1:16</p>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/question-cover.png"
            alt="受話器が外れた黒電話とコードを描いた、Questionの白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 03</span>
              <b>2026</b>
            </div>
            <p className="eyebrow">NEW RECORDING</p>
            <h3>Question</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/question.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">クリア・音量調整版 / 1:56</p>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/erimo-misaki-cover.png"
            alt="強風の岬に立つコート姿と荒波を描いた、えりも岬の白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 04</span>
              <b>2026</b>
            </div>
            <p className="eyebrow">NEW RECORDING</p>
            <h3>えりも岬</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/erimo-misaki.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">クリア・音量調整版 / 1:28</p>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/54-summer-arrange-cover.png"
            alt="午前7時を表示する古いラジオと二人のシルエットを描いた、54歳の夏 アレンジverの白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 05</span>
              <b>2026</b>
            </div>
            <p className="eyebrow">RADIO NEWS ARRANGE</p>
            <h3>54歳の夏<br />アレンジver</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/54-summer-arrange.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">午前7時のニュース／中継回線アレンジ / 1:48</p>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/namba-14-demo-cover.webp"
            alt="14時を示す街時計と難波を歩く二人を描いた、なんば14時（仮）デモ版の白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 06</span>
              <b>2026</b>
            </div>
            <p className="eyebrow">DEMO RECORDING</p>
            <h3>なんば14時（仮）<br />デモ版</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/namba-14-demo.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">冒頭カット・クリア調整版 / 2:22</p>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/august-rain-cover.webp"
            alt="傘の下に立つ二人とギターを描いた、八月の雨のシンプルな白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 07</span>
              <b>2026</b>
            </div>
            <p className="eyebrow">LIVE RECORDING</p>
            <h3>八月の雨</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/august-rain.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">カラオケボックス録音／声前クリア版 / 3:15</p>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/today-between-cover.webp"
            alt="夜と朝を分ける白黒の境界に二人が立つ、今日のあわいのジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 08</span>
              <b>2026</b>
            </div>
            <p className="eyebrow">LIVE RECORDING</p>
            <h3>今日のあわい</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/today-between.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">外部音楽低減・強力版 / 4:12</p>
            <div className="alternateTake">
              <div className="alternateTakeLabel"><span>AI ARRANGE</span><b>NEW</b></div>
              <h4>今夜もどこかで会いましょう</h4>
              <p className="credits">AI VERSION / BASED ON「今日のあわい」</p>
              <audio controls preload="metadata">
                <source src="/today-between-ai.mp3" type="audio/mpeg" />
                お使いのブラウザは音声再生に対応していません。
              </audio>
              <p className="note">「今日のあわい」AIアレンジ版 / 4:06</p>
            </div>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/everyday-me-cover.webp"
            alt="朝の窓辺でギターと過ごす一人を描いた、日常の僕の白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 09</span>
              <b>2026</b>
            </div>
            <p className="eyebrow">LIVE RECORDING</p>
            <h3>日常の僕</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/everyday-me.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">冒頭カット・クリア調整版 / 2:45</p>
            <div className="alternateTake">
              <div className="alternateTakeLabel"><span>MIX VERSION</span><b>NEW</b></div>
              <h4>まあいいか</h4>
              <p className="credits">MIX VERSION / BASED ON「日常の僕」</p>
              <audio controls preload="metadata">
                <source src="/everyday-me-mix.mp3" type="audio/mpeg" />
                お使いのブラウザは音声再生に対応していません。
              </audio>
              <p className="note">「日常の僕」MIX版 / 3:04</p>
            </div>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/miketsu-funso-cover.png"
            alt="昭和の労働争議を思わせる群衆を描いた、未決紛争の白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 10</span>
              <b>NEW</b>
            </div>
            <p className="eyebrow">LIVE RECORDING</p>
            <h3>未決紛争</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/miketsu-funso.m4a" type="audio/mp4" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">冒頭カット・クリア調整版 / 3:23</p>
            <a className="trackFilmLink" href="#miketsu-film">「未決紛争」PVを見る ↗</a>
            <div className="alternateTake">
              <div className="alternateTakeLabel"><span>AI ARRANGE</span><b>NEW</b></div>
              <h4>Yamechimae Donmai</h4>
              <p className="credits">AI VERSION / BASED ON「未決紛争」</p>
              <audio controls preload="metadata">
                <source src="/miketsu-funso-ai.mp3" type="audio/mpeg" />
                お使いのブラウザは音声再生に対応していません。
              </audio>
              <p className="note">「未決紛争」AIアレンジ版 / 3:12</p>
            </div>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/otsukaresama-cover.png"
            alt="終電前のホームに立つ細身の会社員を描いた、お疲れ様です。の白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 11</span>
              <b>NEW</b>
            </div>
            <p className="eyebrow">NEW SONG / REMASTERED</p>
            <h3>お疲れ様です。</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/otsukaresama.mp3" type="audio/mpeg" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">Remastered / 4:02</p>
            <div className="alternateTake">
              <div className="alternateTakeLabel"><span>RETAKE</span><b>NEW</b></div>
              <h4>お疲れ様です。— 取りなおし版</h4>
              <p className="credits">NEW VOCAL TAKE / THE O.P</p>
              <audio controls preload="metadata">
                <source src="/otsukaresama-retake.mp3" type="audio/mpeg" />
                お使いのブラウザは音声再生に対応していません。
              </audio>
              <p className="note">取りなおし版 / 4:02</p>
            </div>
            <details className="lyricsDisclosure">
              <summary>歌詞を見る</summary>
              <div className="lyricsText">
                <h4>【1番】</h4>
                <p>ねぇ僕は毎日<br />仕事に勤しんでいるよ<br />気づけば夜になるほど<br />夢中で取り組んでいるよ</p>
                <p>だけども失敗したり<br />うまくいかなくて落ち込むよ<br />自分を責めたりしちゃって<br />苛立つ時もありますよ</p>
                <p>ねぇーーそんな毎日<br />あなたはどう思いますか<br />だいたい似たような事で<br />過ごしてると思います</p>
                <p>あーーーどこか遠くへ<br />行きたくなったりするよ<br />だけど働かないとね<br />感情的になれないね</p>
                <p>愛する<br />人よ<br />元気にしてますか</p>
                <p className="lyricsChorus">お疲れ様です<br />ほんとにほんとにお疲れ様です<br />ご苦労様です<br />ほんとにほんとにご苦労様です</p>
                <h4>【2番】</h4>
                <p>ねぇ僕はこの頃<br />昔を思い出しているよ<br />気づけば歳を重ねて<br />知らないうちに大人だよ</p>
                <p>だけども笑ってみたり<br />くだらないことで悩んだり<br />誰かを羨ましがったり<br />情けない時もありますよ</p>
                <p>ねぇーーそんな人生<br />あなたはどう思いますか<br />だいたい似たような道を<br />歩いてると思います</p>
                <p>愛する<br />人よ<br />元気にしてますか</p>
                <p className="lyricsChorus">お疲れ様です<br />ほんとにほんとにお疲れ様です<br />ご苦労様です<br />ほんとにほんとにご苦労様です</p>
              </div>
            </details>
          </div>
        </div>
        <div className="newTrack">
          <img
            className="newTrackArt"
            src="/nanimo-sezu-cover.png"
            alt="川辺で普段着の男が黄昏る姿を描いた、何にもせずの白黒ジャケット"
          />
          <div className="newTrackMain">
            <div className="newTrackNumber">
              <span>TRACK 12</span>
              <b>NEW</b>
            </div>
            <p className="eyebrow">NEW SONG / ORIGINAL MIX</p>
            <h3>何にもせず</h3>
            <p className="credits">GUITAR &amp; VOCAL / THE O.P</p>
            <audio controls preload="metadata">
              <source src="/nanimo-sezu.mp3" type="audio/mpeg" />
              お使いのブラウザは音声再生に対応していません。
            </audio>
            <p className="note">Original mix / 3:28</p>
            <details className="lyricsDisclosure">
              <summary>歌詞を見る</summary>
              <div className="lyricsText">
                <h4>【1番】</h4>
                <p>かわべに映るビルの影<br />はるか空にはジェット機が飛んで</p>
                <p className="lyricsChorus">なんにもせず黄昏て<br />何もしたくない</p>
                <p>急ぎ足のサラリーマン<br />それを尻目におじいさん</p>
                <p className="lyricsChorus">なんにもせず黄昏て<br />何もしたくない</p>
                <p>今日という日を引き替えに<br />心の中をひと休み<br />時計の針がカチカチと時を刻む</p>
                <p>きっと幸せなんかも気付かぬまま<br />毎日が過ぎてゆき<br />ぼちぼちやるさと唾を吐いて<br />タバコをふかした</p>
                <h4>【2番】</h4>
                <p>夕陽に染まるビルの窓<br />東の空にお月さん</p>
                <p className="lyricsChorus">なんにもせず黄昏て<br />何もしたくない</p>
                <p>自転車こいでる学生さん<br />ベンチで酒飲むおじいさん</p>
                <p className="lyricsChorus">なんにもせず黄昏て<br />何もしたくない</p>
                <p>今日という日を引き替えに<br />心の中をひと休み<br />時計の針がカチカチと時を刻む</p>
                <p>きっと大事なことにも気付かぬまま<br />毎日が過ぎてゆき<br />仕方がないなと空を見上げ<br />タバコを消した</p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="versionTeaser section" aria-labelledby="version-teaser-title">
        <div className="sectionIndex">
          <span>5×</span>
          <p>SPECIAL / ONE LYRIC, FIVE ARRANGEMENTS</p>
        </div>
        <div className="versionTeaserBody">
          <div className="versionTeaserCopy">
            <p className="eyebrow">LISTEN &amp; COMPARE</p>
            <h2 id="version-teaser-title">BOTH</h2>
            <p>同じ歌詞、5つの顔。<br />アレンジが変われば、曲はどこまで変わるのか。</p>
            <a className="versionCta" href="/okama-versions/">5バージョンを聴き比べる <span aria-hidden="true">↗</span></a>
          </div>
          <div className="versionFive" aria-hidden="true"><span>01</span><span>02</span><span>03</span><span>04</span><span>05</span></div>
        </div>
      </section>

      <section className="gameTeaser section darkSection" id="game" aria-labelledby="game-title">
        <div className="sectionIndex light">
          <span>04</span>
          <p>GAME風 / MUSIC EXPERIENCE</p>
        </div>
        <div className="gameTeaserBody">
          <div className="gameTeaserCopy">
            <p className="eyebrow">YAMECHIMAE × DONMAI</p>
            <h2 id="game-title">押して、<br />押し返す。</h2>
            <p>「やめちまえ」と「どんまい」。<br />楽曲の掛け声に合わせて二つの勢力がぶつかる、THE O.PのGAME風ミュージック体験。</p>
            <a className="gameCta" href="/game">GAME風を始める <span aria-hidden="true">↗</span></a>
          </div>
          <a className="gameVisual" href="/game" aria-label="やめちまえ × どんまい GAME風を開く">
            <span>RED CROWD</span><b>VS</b><span>BLUE CROWD</span>
          </a>
        </div>
      </section>

      <section className="manifesto" aria-label="THE O.Pのステートメント">
        <p>年齢は、終わる理由にならない。</p>
        <p>格好よさは、若さではない。</p>
        <p className="inverse">THE O.Pは、いま始まる。</p>
      </section>

      <footer>
        <img src="/the-op-logo.png" alt="THE O.P" />
        <div>
          <p>THE O.P / OFFICIAL SITE</p>
          <p>© 2026 THE O.P</p>
        </div>
      </footer>
    </main>
  );
}

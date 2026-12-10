'use client';

import { useEffect, useState } from 'react';

const songs = [
  { id: 'dress', title: 'Dress', artist: 'Taylor Swift', note: 'For everything we kept almost saying.', url: 'https://music.apple.com/vc/song/1440934421', embed: 'https://embed.music.apple.com/us/song/1440934421', number: '01' },
  { id: 'make-you-mine', title: 'Make You Mine', artist: 'PUBLIC', note: 'For the part where we finally say it.', url: 'https://music.apple.com/us/song/1474871034', embed: 'https://embed.music.apple.com/us/song/1474871034', number: '02' },
];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const [copied, setCopied] = useState(false);
  const [noCount, setNoCount] = useState(0);

  useEffect(() => {
    document.body.classList.toggle('invitation-open', opened);
    return () => document.body.classList.remove('invitation-open');
  }, [opened]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch { setCopied(false); }
  };

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      {!opened && (
        <section className="cover" aria-label="Invitation envelope">
          <div className="cover-topline"><span>A LETTER ACROSS THE DISTANCE</span><span>JUST FOR YOU · Nº 001</span></div>
          <div className="envelope-wrap">
            <div className="envelope-shadow" />
            <div className="envelope">
              <div className="envelope-flap" />
              <div className="envelope-letter"><span className="letter-script">A little something</span><span className="letter-serif">for Paruuu.</span></div>
              <div className="wax-seal"><span>✳</span></div>
            </div>
          </div>
          <p className="cover-kicker">SOME THINGS ARE WORTH THE WAIT</p>
          <h1 className="cover-title">A little closer<br/><em>to you.</em></h1>
          <p className="cover-copy">A few things I've been meaning to tell you. Open when you're ready.</p>
          <button className="button button-dark" onClick={() => setOpened(true)}>OPEN YOUR INVITATION <span>↗</span></button>
          <span className="cover-bottom">FROM MY SIDE OF THE DISTANCE · WITH INTENTION</span>
        </section>
      )}

      {opened && (
        <>
          <nav className="nav"><a className="wordmark" href="#top">A / R <span>THE ART OF ROMANCE</span></a><a href="#promises">MY PROMISES <span>↘</span></a></nav>
          <section className="hero" id="top">
            <div className="hero-image" role="img" aria-label="Soft blush flowers and silk" />
            <div className="hero-content">
              <p className="eyebrow"><span className="eyebrow-line"/> A LITTLE SOMETHING FROM ME TO YOU <span className="eyebrow-line"/></p>
              <h1>Across the<br/><em>distance,</em></h1>
              <p className="hero-sub">Somehow, even from miles away, you have become my favourite part of every day.</p>
              <a className="text-link" href="#the-question">LET ME EXPLAIN <span>↓</span></a>
            </div>
            <div className="hero-index">01 — 05</div>
            <div className="hero-side-note">MILES APART · ON THE SAME PAGE</div>
          </section>

          <section className="intro section-pad" id="the-question">
            <div className="section-label">01 / THE INTENTION</div>
            <div className="intro-main">
              <p className="script-line">Paruuu, there is something I've wanted to say.</p>
              <h2>Distance is a detail.<br/><em>You are the point.</em></h2>
              <p className="body-copy">I know we have miles between us, screens in the middle of our conversations, and days when I wish you were just a little closer. But getting to know you has made one thing clear: I don't want this to stay somewhere between almost and maybe. I want to choose you, properly, and see where we can take this — together.</p>
              <div className="signature"><span>With intention,</span><strong>Someone who wants to be yours.</strong></div>
            </div>
            <div className="intro-stamp">MADE<br/>FOR<br/>YOU <span>♡</span></div>
          </section>

          <section className="promises section-pad" id="promises">
            <div className="section-label">A PROMISE, NOT JUST A QUESTION</div>
            <div className="promises-heading">
              <p className="script-line">If I ask you to trust me with your heart...</p>
              <h2>Let me tell you<br/><em>what I promise.</em></h2>
              <p className="promise-mantra">Because promise is everything.</p>
            </div>
            <div className="promise-list">
              <article className="promise-item"><span>I.</span><div><h3>I'll be there because I want to.</h3><p>I promise to show up for you willingly, never making you feel like loving you is a responsibility or an obligation.</p></div></article>
              <article className="promise-item"><span>II.</span><div><h3>You won't have to wonder if I'm there.</h3><p>I promise to never let you feel my absence — even on the days distance keeps me from being right beside you.</p></div></article>
              <article className="promise-item"><span>III.</span><div><h3>One day, the hug will say it all.</h3><p>I promise to hug you ache se — the kind that lasts until you cry, and then a little longer.</p></div></article>
            </div>
            <p className="promise-foot">Not pretty words for one evening. Things I intend to live by.</p>
          </section>

          <section className="interlude">
            <div className="interlude-image" />
            <div className="interlude-caption"><span>UNTIL DISTANCE BECOMES A MEMORY</span><span>OUR NEXT CHAPTER, PERHAPS</span></div>
          </section>

          <section className="details section-pad" id="the-evening">
            <div className="section-label">02 / THE EVENING</div>
            <div className="details-heading"><p className="script-line">A little hope for sometime soon</p><h2>Maybe the next time<br/><em>is in person.</em></h2></div>
            <div className="details-grid">
              <article className="detail-card detail-card-when"><span className="detail-no">I.</span><span className="detail-title">THE WHEN</span><p>Whenever it feels right.</p><small>ONLY WHEN IT WORKS FOR BOTH OF US</small></article>
              <article className="detail-card"><span className="detail-no">II.</span><span className="detail-title">THE WHERE</span><p>Wherever we finally get to be together.</p><small>WE CAN DECIDE TOGETHER</small></article>
              <article className="detail-card"><span className="detail-no">III.</span><span className="detail-title">THE PLAN</span><p>One proper hello, no screen between us.</p><small>NO PLAN NEEDS TO BE MADE TODAY</small></article>
            </div>
            <p className="details-footnote">This is just a possibility for another day. There is no date to plan around and nothing you need to decide now.</p>
          </section>

          <section className="soundtrack section-pad" id="soundtrack">
            <div className="section-label">03 / OUR SOUNDTRACK</div>
            <div className="soundtrack-head"><div><p className="script-line">Two songs. A thousand little feelings.</p><h2>Our little<br/><em>soundtrack.</em></h2></div><div className="music-note">♪</div></div>
            <p className="body-copy soundtrack-copy">You know why these two are here. I wanted them to have a place in this little corner of the internet that is just ours.</p>
            <div className="tracks">
              {songs.map(song => (
                <article className="track" key={song.id}>
                  <div className="track-meta"><span className="track-no">{song.number}</span><div><h3>{song.title}</h3><p>{song.artist}</p><small>{song.note}</small></div></div>
                  <iframe title={`${song.title} by ${song.artist} on Apple Music`} src={song.embed} width="100%" height="175" frameBorder="0" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" loading="lazy" />
                  <a className="apple-link" href={song.url} target="_blank" rel="noreferrer">OPEN IN APPLE MUSIC ↗</a>
                </article>
              ))}
            </div>
            <p className="spotify-note">Open either track in Apple Music. Nothing plays until you press play.</p>
          </section>

          <section className="rsvp section-pad" id="rsvp">
            <div className="rsvp-flower" aria-hidden="true">✳</div>
            <div className="section-label">04 / THE QUESTION I'VE BEEN SAVING</div>
            <p className="script-line">Paruuu, so here goes. No more almost.</p>
            <h2>Will you be<br/><em>my girlfriend?</em></h2>
            <p className="rsvp-copy">I'd like to choose you, in all the little ways and all the big ones. Even from here.</p>
            {!accepted ? (
              <>
                <div className="rsvp-actions"><button className="button button-dark" onClick={() => { setAccepted(true); setShowNote(true); }}>YES. I'M YOUR GIRLFRIEND. <span>♡</span></button><button className="button button-quiet" onClick={() => setShowNote(true)}>LET'S TALK ABOUT IT</button></div>
                <button className="tiny-tease" onClick={() => setNoCount((n) => n + 1)}>{noCount === 0 ? 'I have a question…' : noCount === 1 ? 'Wait, are you sure you meant to click that?' : noCount === 2 ? 'Paruuu, I prepared a whole website 😭' : noCount === 3 ? 'Okay, okay. I’ll stop being dramatic.' : 'I promise I can behave. (Mostly.)'}</button>
              </>
            ) : (
              <div className="accepted"><span className="accepted-mark">♡</span><p className="accepted-kicker">THE WAIT, THE SILENCE, THE LITTLE HOPES...</p><h3>It finally happened.</h3><p>And just like that, we're not wondering what this could be anymore. We're choosing to find out.</p><p className="dress-line">“I don't want you like a best friend.”</p><p>I can't wait to see what we make of this. And hopefully, to turn these miles into a real hug soon.</p><button className="button button-dark" onClick={() => setShowNote(true)}>A LITTLE NOTE FOR YOU <span>↗</span></button></div>
            )}
            {showNote && <div className="personal-note"><button className="note-close" onClick={() => setShowNote(false)} aria-label="Close note">×</button><span className="script-line">One last thing, Paruuu...</span><p>I promise to be there willingly, never as if you're a responsibility. I promise to make sure you never have to question whether I'm present, even when miles sit between us. And when I finally get to hold you, I owe you the biggest hug — ache se, until you cry, and then I'll probably refuse to let go for a little longer.</p><p>Distance won't make every day easy. But I want to keep showing up, communicating, making the effort, and choosing you. Whenever we do get to meet, I want that first hello to feel like the beginning of everything.</p><strong>— Yours, if you'll have me.</strong></div>}
          </section>

          <footer className="footer"><div className="footer-mark">A / R</div><p>THE ART OF ROMANCE</p><span>UNTIL THE DISTANCE GETS A LITTLE SMALLER</span><button onClick={copyLink}>{copied ? 'LINK COPIED ✓' : 'SHARE THIS INVITATION ↗'}</button></footer>
        </>
      )}
    </main>
  );
}

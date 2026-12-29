export const sitePage = String.raw`<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#fdf6e6">
<title>Two Strangers (TwoStrangers): Free Anonymous Random Chat</title>
<meta name="description" content="Two Strangers is the original TwoStrangers random chat. Talk to strangers in a free, anonymous, text-only chat. No account needed, no names.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="icon" href="https://twostrangers.social/favicon.ico">
<style>
:root{
  --bg:#fdf6e6; --card:#fffdf8; --ink:#3b2b21; --ink-soft:#75614f;
  --field-line:#9c8a72; --field:#f6efe2; --tile:#f8f1e3;
  --pill-line:rgba(59,43,33,.16); --accent:#f6c445; --accent-hover:#efb92e;
  --accent-ink:#3b2b21; --accent-focus:rgba(59,43,33,.6);
  --card-rgb:255,253,248; --card-radius:28px;
  --card-shadow:0 1px 2px rgba(59,43,33,.04), 0 18px 40px -26px rgba(59,43,33,.24);
  --dot-color:rgba(59,43,33,.11);
  --dots:radial-gradient(circle at 1px 1px, var(--dot-color) 1px, transparent 1.6px) 0 0 / 22px 22px;
  --font:'Nunito',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;
  --font-display:'Fredoka',var(--font);
  --ctl-h:44px; --online:#2fa457;
  --dur-panel:240ms; --ease-out:cubic-bezier(.2,0,0,1);
}
*{box-sizing:border-box}
html{height:100%;-webkit-text-size-adjust:100%;text-size-adjust:100%;touch-action:manipulation}
body{
  margin:0;min-height:100dvh;background:var(--dots),var(--bg);color:var(--ink);
  font-family:var(--font);font-size:15px;font-weight:500;line-height:1.42;
  -webkit-font-smoothing:antialiased;
}
@media(min-width:900px){body{font-size:16px}}
:where(h1,h2,h3){font-family:var(--font-display);font-weight:600}
:where(a,button,[tabindex]:not([tabindex='-1'])):where(:focus-visible){outline:2px solid var(--accent-focus);outline-offset:2px}
#app{min-height:100dvh;display:flex;flex-direction:column}
.landing{position:relative;min-height:100dvh;display:flex;flex-direction:column}
.landing .home{flex:1 0 auto;width:100%;max-width:560px;margin:0 auto;padding:14px 10px 0;display:flex;flex-direction:column}
.topbar{flex:0 0 auto;position:relative;z-index:1;width:100%;padding:0;display:block;background:transparent}
.navbar__inner{position:relative;width:100%;height:56px;margin:0;padding:0 10px 0 9px;display:flex;align-items:center;gap:6px}
.brand{flex:0 1 auto;min-width:0;height:44px;display:flex;align-items:center;gap:6px;border-radius:14px;color:var(--ink);text-decoration:none}
.brand__logo{flex:0 0 auto;display:block;width:34px;height:34px;margin:5px;border-radius:9px;object-fit:cover}
.brand__name{display:block;font-family:var(--font-display);font-size:19px;font-weight:600;line-height:1.05;letter-spacing:-.2px;white-space:nowrap;translate:0 -8px}
.online{position:absolute;left:59px;top:calc(50% + 4px);display:inline-flex;align-items:center;font-size:12px;font-weight:700;line-height:1.2;color:var(--ink-soft);white-space:nowrap;pointer-events:none}
.online__text::before{content:'';display:inline-block;width:7px;height:7px;margin-right:5px;border-radius:50%;background:var(--online);vertical-align:.05em}
.navbar__tools{flex:0 0 auto;margin-left:auto;display:flex;align-items:center;gap:6px}
.pill{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:0 16px 0 12px;height:40px;border:1px solid var(--pill-line);border-radius:999px;background:rgba(var(--card-rgb),.8);color:var(--ink);font-family:var(--font-display);font-size:14px;font-weight:600;line-height:1;white-space:nowrap;text-decoration:none;cursor:pointer;transition:border-color .15s ease}
.pill:hover{border-color:var(--field-line)}
.pill--lg{height:var(--ctl-h);font-size:15px}
.pill svg{flex:none;width:20px;height:20px}
.nav-account{padding:0 15px 0 11px;gap:6px;font-size:14px}
.nav-gear{width:var(--ctl-h);padding:0}
.nav-gear__text{display:none}
@media(max-width:374.98px){.nav-account{width:var(--ctl-h);padding:0}.nav-account__text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}
@media(min-width:900px){
  .navbar__inner{height:72px;padding:0 24px;gap:8px}
  .brand{gap:10px}.brand__logo{width:40px;height:40px;margin:0;border-radius:11px}
  .brand__name{font-size:23px;translate:none}
  .online{position:static;margin-left:10px;font-size:14px}
  .online__text::before{width:8px;height:8px;margin-right:7px}
  .navbar__tools{gap:8px}.nav-gear__text{display:inline}
}
.landing main{width:100%;padding:36px 16px 26px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:var(--card-radius);background:var(--card);box-shadow:var(--card-shadow);text-align:center}
.hero{width:100%;max-width:470px;text-align:center}
.hero__logo{display:block;width:80px;height:80px;margin:0 auto 14px;border-radius:20px;object-fit:cover}
.hero__title{margin:0;font-family:var(--font-display);font-size:33px;font-weight:600;line-height:1.1;letter-spacing:-.3px;text-wrap:balance;color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:var(--ctl-h);padding:0 20px 0 16px;border:0;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-family:var(--font-display);font-size:15px;font-weight:600;line-height:1;white-space:nowrap;text-decoration:none;cursor:pointer;transition:background-color .15s ease}
.btn:hover{background:var(--accent-hover)}
.btn svg{flex:none;width:20px;height:20px}
.landing .btn{display:flex;width:100%;height:56px;margin:26px 0 0;font-size:18px}
.landing .btn svg{width:22px;height:22px}
.start-prefs{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%;min-height:40px;margin-top:12px}
.age-line{margin:14px auto 0;max-width:470px;font-size:13px;font-weight:600;line-height:1.45;color:var(--ink-soft);text-wrap:pretty}
.age-line a{color:var(--ink);font-weight:700;white-space:nowrap;text-decoration:underline;text-underline-offset:2px}
.home__side{margin-top:30px}
.links__title{margin:0 0 10px 8px;font-family:var(--font-display);font-size:17px;font-weight:600;line-height:1.2;color:var(--ink)}
.links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.link-card{position:relative;min-width:0;height:var(--ctl-h);padding:0 8px;display:flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--pill-line);border-radius:999px;background:rgba(var(--card-rgb),.8);color:var(--ink);font-family:var(--font-display);font-size:14px;font-weight:600;line-height:1;white-space:nowrap;text-decoration:none;transition:border-color .15s ease}
.link-card:hover{border-color:var(--field-line)}
.link-card__icon{flex:none;width:18px;height:18px;color:var(--ink)}
.link-card__label,.link-card__handle{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media(max-width:374.98px){.links{grid-template-columns:repeat(2,minmax(0,1fr))}}
.note{width:100%;margin-top:14px;padding:12px 14px;border-radius:20px;background:rgba(var(--card-rgb),.8);text-align:start}
.note__label{margin:0 0 6px;font-size:13px;font-weight:700;color:var(--ink-soft)}
.note__address{display:block;padding:8px 10px;border-radius:12px;background:var(--field);font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px;font-weight:600;line-height:1.5;color:var(--ink);text-align:left;overflow-wrap:anywhere;user-select:all}
@media(max-width:620px){.note__address{font-size:clamp(9px,calc((100vw - 68px)/27),12px)}}
.note__buy{width:100%;margin-top:10px;height:52px;font-size:17px}
.landing footer{flex:0 0 auto;margin-top:auto}
.foot{padding:28px 8px 14px;text-align:center}
.foot p{margin:0 0 6px;font-size:13px;font-weight:600;line-height:1.4;color:var(--ink-soft);text-wrap:balance}
.foot__links{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 14px}
.foot__links a{font-size:13px;font-weight:700;color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.foot__links--topics{margin-top:4px}
.foot__links--topics a{font-weight:600;color:var(--ink-soft);text-decoration:none}
@media(max-width:620px) and (max-height:700px){
  .landing main{padding-top:22px;padding-bottom:18px}
  .hero__title{font-size:clamp(1.75rem,8.4vw,2.05rem)}
  .landing .btn{margin-top:14px}
  .start-prefs{flex-wrap:nowrap;margin-top:8px}
  .age-line{margin-top:8px;line-height:1.4}
}
@media(min-width:900px){
  .landing .home{max-width:none;padding:0 24px 24px;display:grid;grid-template-columns:minmax(0,2fr) minmax(320px,1fr);grid-template-rows:auto 1fr;column-gap:24px;min-height:calc(100dvh - 72px)}
  .landing main{grid-column:1;grid-row:1 / span 2;min-height:100%;padding:48px 80px}
  .home__side{grid-column:2;grid-row:1;margin-top:0;padding-top:12px}
  .landing footer{grid-column:2;grid-row:2;align-self:end;margin-top:0}
  .hero{max-width:752px}
  .hero__logo{width:96px;height:96px;margin-bottom:20px;border-radius:24px}
  .hero__title{font-size:60px;line-height:1.05;letter-spacing:-.6px}
  .landing .btn{width:340px;height:60px;margin:36px auto 0;font-size:19px}
  .start-prefs{gap:10px;margin-top:14px}
  .age-line{margin-top:18px;font-size:14px;line-height:1.5}
  .links__title{margin:0 0 14px 8px;font-size:26px}
  .links{grid-template-columns:minmax(0,1fr);gap:6px}
  .link-card{height:auto;padding:8px 16px 8px 12px;display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:14px;row-gap:2px;align-items:center;border:0;border-radius:20px;background:rgba(var(--card-rgb),.9);font-family:var(--font);line-height:1.3;white-space:normal;text-align:start}
  .link-card:hover{background:var(--card)}
  .link-card__icon{grid-column:1;grid-row:1 / span 2;box-sizing:border-box;width:44px;height:44px;padding:11px;border-radius:50%;background:var(--field)}
  .link-card__label,.link-card__handle{position:static;grid-column:2;width:auto;height:auto;overflow:visible;clip-path:none;white-space:normal}
  .link-card__label{grid-row:1;font-size:13px;font-weight:700;color:var(--ink-soft)}
  .link-card__handle{grid-row:2;min-width:0;font-family:var(--font-display);font-size:16px;font-weight:600;color:var(--ink);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
  .note{margin-top:8px}
  .foot{padding:14px 8px 4px;text-align:start}
  .foot p{font-size:14px}
  .foot__links{justify-content:flex-start;gap:6px 16px}
  .foot__links a{font-size:14px}
  .foot__links--topics a{font-size:13px}
}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.hero__title,.landing .btn,.links,.note{animation:rise var(--dur-panel) var(--ease-out) backwards}
.landing .btn{animation-delay:60ms}
.links{animation-delay:120ms}
.note{animation-delay:160ms}
@media(prefers-reduced-motion:reduce){.hero__title,.landing .btn,.links,.note{animation:none}}
.sheet{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(43,32,24,.42);padding:0}
.sheet[hidden]{display:none}
.sheet__panel{width:100%;max-width:460px;background:var(--card);border-radius:22px 22px 0 0;padding:10px 16px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -12px 40px -20px rgba(43,32,24,.35)}
@media(min-width:900px){.sheet{align-items:center;padding:24px}.sheet__panel{border-radius:22px}}
.sheet__handle{width:36px;height:4px;margin:0 auto 14px;border-radius:999px;background:#e3d6c1}
.sheet__title{margin:0 0 4px;font-family:var(--font-display);font-size:19px;font-weight:600;color:var(--ink);text-align:center}
.sheet__sub{margin:0 0 16px;font-size:13px;font-weight:600;color:var(--ink-soft);text-align:center}
.sheet__opt{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;margin-bottom:8px;padding:0 14px;border:1px solid var(--pill-line);border-radius:16px;background:var(--field);color:var(--ink);font-family:var(--font-display);font-size:16px;font-weight:600;cursor:pointer;text-align:start;transition:border-color .15s ease,background-color .15s ease}
.sheet__opt:hover{border-color:var(--field-line);background:var(--tile)}
.sheet__opt svg{flex:none;width:26px;height:26px}
.sheet__ca{display:flex;align-items:center;gap:10px;width:100%;margin-top:4px;padding:10px 12px;border-radius:14px;background:var(--tile)}
.sheet__ca code{flex:1;min-width:0;font-family:ui-monospace,monospace;font-size:11px;font-weight:600;color:var(--ink-soft);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sheet__copy{flex:none;border:0;border-radius:999px;padding:7px 13px;background:var(--card);color:var(--ink);font-family:var(--font-display);font-size:12px;font-weight:600;cursor:pointer}
.sheet__close{width:100%;margin-top:10px;height:44px;border:0;border-radius:999px;background:transparent;color:var(--ink-soft);font-family:var(--font-display);font-size:14px;font-weight:600;cursor:pointer}
</style>
</head>
<body>
<div id="app">
  <div class="landing">
    <header class="topbar navbar">
      <div class="navbar__inner">
        <a class="brand" href="/site">
          <img class="brand__logo" src="https://twostrangers.social/assets/logo.jpg" alt="TwoStrangers" width="34" height="34">
          <span class="brand__name">TwoStrangers</span>
        </a>
        <span class="online"><span class="online__text"><bdi class="online__n">23,160+</bdi> online</span></span>
        <div class="navbar__tools">
          <button class="pill pill--lg nav-account" type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="10" r="3.2"></circle><path d="M6.2 18.6c1.3-2 3.4-3.2 5.8-3.2s4.5 1.2 5.8 3.2"></path></svg>
            <span class="nav-account__text">Account</span>
          </button>
          <button class="pill pill--lg nav-gear" type="button" aria-label="Settings">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            <span class="nav-gear__text">Settings</span>
          </button>
        </div>
      </div>
    </header>

    <div class="home">
      <main>
        <section class="hero">
          <img class="hero__logo" src="https://twostrangers.social/assets/logo.jpg" alt="" width="80" height="80" decoding="async">
          <h1 class="hero__title">Talk to someone new.</h1>
          <div class="start-area">
            <button class="btn" type="button" data-buy>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"></path></svg>
              <span>Start Chatting</span>
            </button>
            <div class="start-prefs">
              <button class="pill" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg><span>Global</span></button>
              <button class="pill" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5 3 10.5h8zM5.5 14h4a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 4 19.5v-4A1.5 1.5 0 0 1 5.5 14z"></path><circle cx="17" cy="7" r="3.5"></circle><circle cx="17" cy="17.5" r="3.5"></circle></svg><span>Interests</span></button>
            </div>
            <p class="age-line">18+ only. By tapping Start Chatting you confirm you are 18 or older and agree to our <a href="https://twostrangers.social/terms">Terms</a> and <a href="https://twostrangers.social/privacy">Privacy Policy</a>.</p>
          </div>
        </section>
      </main>

      <div class="home__side">
        <h2 class="links__title">Join the community</h2>
        <nav class="links">
          <a class="link-card" href="https://x.com/TwoStrangersX" target="_blank" rel="noopener">
            <svg class="link-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"></path></svg>
            <span class="link-card__label">Official X account</span><span class="link-card__handle">x.com/TwoStrangersX</span>
          </a>
          <a class="link-card" href="https://discord.gg/twostrangers-social" target="_blank" rel="noopener">
            <svg class="link-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.6 12.6 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.009c.12.1.246.199.373.293a.077.077 0 0 1-.007.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.029.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"></path></svg>
            <span class="link-card__label">Discord Community</span><span class="link-card__handle">discord.gg/twostrangers-social</span>
          </a>
          <a class="link-card" href="https://t.me/TwoStrangers_Updates" target="_blank" rel="noopener">
            <svg class="link-card__icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"></path></svg>
            <span class="link-card__label">Telegram community</span><span class="link-card__handle">t.me/TwoStrangers_Updates</span>
          </a>
        </nav>

        <div class="note">
          <p class="note__label">Coin Address</p>
          <code class="note__address" id="ca" dir="ltr">7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump</code>
          <button class="btn note__buy" type="button" data-buy>Buy Now</button>
        </div>
      </div>

      <footer>
        <div class="foot">
          <p>TwoStrangers · be kind to the person on the other side.</p>
          <p>TwoStrangers is the original random chat with strangers, formerly at twostrangers.pages.dev. Our only official address is twostrangers.social.</p>
          <nav class="foot__links">
            <a href="https://twostrangers.social/about">About</a>
            <a href="https://twostrangers.social/games">Games</a>
            <a href="https://twostrangers.social/privacy">Privacy Policy</a>
            <a href="https://twostrangers.social/terms">Terms of Use</a>
            <a href="https://twostrangers.social/contact">Contact</a>
          </nav>
          <div class="foot__links foot__links--topics">
            <a href="https://twostrangers.social/talk-to-strangers">Talk to strangers</a>
            <a href="https://twostrangers.social/random-chat">Random chat</a>
            <a href="https://twostrangers.social/anonymous-chat">Anonymous chat</a>
            <a href="https://twostrangers.social/omegle-alternative">Omegle alternative</a>
          </div>
        </div>
      </footer>
    </div>
  </div>
</div>

<div class="sheet" id="wsheet" hidden>
  <div class="sheet__panel">
    <div class="sheet__handle"></div>
    <p class="sheet__title">Connect a wallet</p>
    <p class="sheet__sub">Choose a wallet to continue.</p>
    <button class="sheet__opt" type="button" id="wphantom">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14c0-5 4-9 9-9s9 4 9 9v4a2 2 0 0 1-2 2h-1v-3h-2v3h-2v-3h-2v3h-2v-3H8v3H5a2 2 0 0 1-2-2z"></path><circle cx="9" cy="11" r="1.2" fill="currentColor"></circle><circle cx="15" cy="11" r="1.2" fill="currentColor"></circle></svg>
      <span>Phantom</span>
    </button>
    <button class="sheet__opt" type="button" id="wevm">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 12 3l9 5.5v7L12 21l-9-5.5z"></path><path d="M12 12v9M3 8.5 12 12l9-3.5"></path></svg>
      <span>Browser wallet</span>
    </button>
    <div class="sheet__ca">
      <code id="ca2">7jHGjfwer6d7eMjvPuHJdxpRxsQk7TDZ7BxVyHEFpump</code>
      <button class="sheet__copy" type="button" id="wcopy">Copy</button>
    </div>
    <button class="sheet__close" type="button" id="wclose">Close</button>
  </div>
</div>

<script type="module" src="/client-sol.js"></script>
<script type="module" src="/client.js"></script>
<script type="module" src="/buy.js"></script>
</body>
</html>`;

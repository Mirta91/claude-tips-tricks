<header class="masthead">
  <nav class="topnav">
    <p class="kicker">Claude Code · Field Notes</p>
    <a class="navlink" href="#/standardization">Team standardization proposal →</a>
  </nav>
  <h1>Tips &amp; Tricks</h1>
  <p class="lede">A working reference for getting sharper results and burning fewer tokens — commands, keyboard shortcuts, a session strategy, and a few plugins worth installing.</p>

  <div class="term" role="img" aria-label="Terminal showing the claude command being run in the CADKit project directory">
    <div class="term-bar"><span></span><span></span><span></span></div>
    <div class="term-line"><span class="path">mirta@val</span> <span style="color:#6f7d75">~/projects $</span> <span class="cmd">claude</span><span class="cursor" aria-hidden="true"></span></div>
  </div>
</header>

<style>
  .masthead{margin-bottom:44px;}

  .topnav{
    display:flex;
    align-items:baseline;
    justify-content:space-between;
    flex-wrap:wrap;
    gap:8px 20px;
    margin:0 0 14px;
  }
  .kicker{
    font-family:"IBM Plex Mono",monospace;
    font-size:12px;
    font-weight:500;
    letter-spacing:0.22em;
    text-transform:uppercase;
    color:var(--accent);
    margin:0;
  }
  .navlink{
    font-family:"IBM Plex Mono",monospace;
    font-size:12.5px;
    color:var(--ink-soft);
    text-decoration:none;
    border-bottom:1px solid var(--line);
    white-space:nowrap;
  }
  .navlink:hover{color:var(--accent-deep);border-bottom-color:var(--accent);}

  .masthead h1{
    font-family:"Space Grotesk",sans-serif;
    font-weight:700;
    font-size:clamp(34px,6vw,52px);
    line-height:1.02;
    letter-spacing:-0.02em;
    margin:0 0 16px;
    color:var(--ink);
  }

  .masthead .lede{
    font-size:17px;
    color:var(--ink-soft);
    max-width:60ch;
    margin:0 0 28px;
  }

  .term{
    background:var(--term);
    border-radius:12px;
    padding:20px 22px 22px;
    font-family:"IBM Plex Mono",monospace;
    font-size:14.5px;
    box-shadow:0 18px 40px -24px rgba(20,30,25,0.55);
    overflow:hidden;
  }
  .term-bar{display:flex;gap:8px;margin-bottom:16px;}
  .term-bar span{width:11px;height:11px;border-radius:50%;background:var(--term-line);}
  .term-bar span:first-child{background:#E06C5A;}
  .term-bar span:nth-child(2){background:#E0B24A;}
  .term-bar span:nth-child(3){background:#54B98A;}
  .term-line{color:#8B978F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .term-line .path{color:#5FBF97;}
  .term-line .cmd{color:#EAF3ED;}
  .cursor{
    display:inline-block;
    width:9px;height:1.05em;
    background:#5FBF97;
    margin-left:3px;
    vertical-align:-2px;
    animation:blink 1.1s steps(1) infinite;
  }
  @keyframes blink{50%{opacity:0;}}

  @media (max-width:560px){
    .term{font-size:12.5px;}
  }

  @media (prefers-reduced-motion:reduce){
    .cursor{animation:none;}
  }
</style>

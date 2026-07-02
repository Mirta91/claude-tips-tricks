<script>
  let { name, tag, desc, href, linkText } = $props();
</script>

<div class="pcard">
  <div class="pcard-head">
    <h3>{name}</h3>
    <span class="tag">{tag}</span>
  </div>
  <p>{@html desc}</p>
  <a {href}>{linkText}</a>
</div>

<style>
  .pcard{
    background:var(--card);
    border:1px solid var(--line);
    border-radius:12px;
    padding:22px 24px;
  }
  .pcard-head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:8px;}
  h3{
    font-family:"Space Grotesk",sans-serif;
    font-weight:600;font-size:19px;margin:0;color:var(--ink);
  }
  .tag{
    font-family:"IBM Plex Mono",monospace;font-size:11px;
    letter-spacing:0.06em;text-transform:uppercase;
    color:var(--accent);background:var(--accent-soft);
    padding:2px 8px;border-radius:20px;
  }
  p{margin:0 0 12px;color:var(--ink-soft);font-size:15px;}
  p :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:13px;
    background:var(--chip);color:var(--accent-deep);
    padding:1px 6px;border-radius:5px;
  }
  a{
    font-family:"IBM Plex Mono",monospace;font-size:13px;
    color:var(--accent-deep);text-decoration:none;
    border-bottom:1px solid var(--accent-soft);
    word-break:break-all;
  }
  a:hover{border-bottom-color:var(--accent);}
  a:focus-visible{outline:2px solid var(--accent);outline-offset:3px;}
</style>

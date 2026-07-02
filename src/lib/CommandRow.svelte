<script>
  let { glyph = '|', name, desc } = $props();
</script>

<div class="row" tabindex="0"><span class="glyph">{glyph}</span><span class="cmd-name">{name}</span><span class="cmd-desc">{@html desc}</span></div>

<style>
  .row{
    display:grid;
    grid-template-columns:20px minmax(120px,auto) 1fr;
    gap:0 16px;
    align-items:baseline;
    padding:13px 6px;
    border-bottom:1px solid var(--line);
    transition:background 0.15s ease;
  }
  .row:hover{background:var(--card);}
  .glyph{
    font-family:"IBM Plex Mono",monospace;
    color:var(--accent);
    font-weight:600;
    user-select:none;
  }
  .cmd-name{
    font-family:"IBM Plex Mono",monospace;
    font-weight:600;
    font-size:14.5px;
    color:var(--accent-deep);
    background:var(--chip);
    padding:2px 8px;
    border-radius:6px;
    white-space:nowrap;
    justify-self:start;
  }
  .cmd-desc{color:var(--ink-soft);font-size:15px;}
  .cmd-desc :global(em){color:var(--ink);font-style:normal;font-weight:500;}

  .row:focus-visible{outline:2px solid var(--accent);outline-offset:3px;}

  @media (max-width:560px){
    .row{grid-template-columns:16px 1fr;gap:6px 12px;}
    .row .cmd-desc{grid-column:2;}
  }
</style>

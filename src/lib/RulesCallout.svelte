<script>
  let { rules } = $props();
</script>

<div class="rules">
  <p class="rules-title">Rules of thumb</p>
  <ul>
    {#each rules as rule}
      <li>{@html rule}</li>
    {/each}
  </ul>
</div>

<style>
  .rules{
    background:var(--amber-soft);
    border-left:3px solid var(--amber);
    border-radius:0 10px 10px 0;
    padding:20px 24px;
    margin-top:28px;
  }
  .rules-title{
    font-family:"IBM Plex Mono",monospace;
    font-size:12px;letter-spacing:0.14em;text-transform:uppercase;
    color:var(--amber);font-weight:600;margin:0 0 12px;
  }
  ul{margin:0;padding:0;list-style:none;}
  li{position:relative;padding:6px 0 6px 22px;font-size:15px;color:var(--ink);}
  li:before{content:"→";position:absolute;left:0;color:var(--amber);font-family:"IBM Plex Mono",monospace;}
  li :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:13px;
    background:#fff;border:1px solid #EADFC4;color:var(--amber);
    padding:1px 6px;border-radius:5px;
  }
  li :global(strong){font-weight:600;}
</style>

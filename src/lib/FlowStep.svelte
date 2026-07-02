<script>
  let { title, desc } = $props();
</script>

<li>
  <h3>{title}</h3>
  <p>{@html desc}</p>
</li>

<style>
  li{
    position:relative;
    padding:0 0 22px 52px;
    counter-increment:step;
  }
  li:before{
    content:counter(step,decimal-leading-zero);
    position:absolute;left:0;top:-2px;
    font-family:"IBM Plex Mono",monospace;
    font-weight:600;font-size:14px;
    color:var(--accent);
    border:1px solid var(--accent-soft);
    background:var(--accent-soft);
    width:34px;height:34px;
    display:flex;align-items:center;justify-content:center;
    border-radius:8px;
  }
  li:not(:last-child):after{
    content:"";position:absolute;left:16px;top:36px;bottom:6px;
    width:1px;background:var(--line);
  }
  h3{
    font-family:"Space Grotesk",sans-serif;
    font-weight:600;font-size:17px;margin:4px 0 4px;color:var(--ink);
  }
  p{margin:0;color:var(--ink-soft);font-size:15px;}
  p :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:13.5px;
    background:var(--chip);color:var(--accent-deep);
    padding:1px 6px;border-radius:5px;
  }
</style>

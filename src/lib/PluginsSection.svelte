<script>
  import PluginCard from './PluginCard.svelte';
  import { plugins } from '../data/content.js';
</script>

<section>
  <p class="eyebrow">03 · Extend</p>
  <h2>Useful plugins &amp; skills</h2>

  <div class="cards">
    {#each plugins as plugin}
      <PluginCard {...plugin} />
    {/each}
  </div>
</section>

<style>
  .cards{display:flex;flex-direction:column;gap:16px;}
</style>

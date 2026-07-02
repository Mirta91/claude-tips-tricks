<script>
  import Header from './lib/Header.svelte';
  import CommandsSection from './lib/CommandsSection.svelte';
  import WorkflowSection from './lib/WorkflowSection.svelte';
  import PluginsSection from './lib/PluginsSection.svelte';
  import Footer from './lib/Footer.svelte';
  import StandardizationPage from './lib/StandardizationPage.svelte';

  let hash = $state(window.location.hash);

  function syncHash() {
    hash = window.location.hash;
  }

  $effect(() => {
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  });
</script>

<div class="wrap">
  {#if hash === '#/standardization'}
    <StandardizationPage />
  {:else}
    <Header />
    <CommandsSection />
    <WorkflowSection />
    <PluginsSection />
    <Footer />
  {/if}
</div>

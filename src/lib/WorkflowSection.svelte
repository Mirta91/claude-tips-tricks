<script>
  import FlowStep from './FlowStep.svelte';
  import RulesCallout from './RulesCallout.svelte';
  import { flowSteps, rules } from '../data/content.js';
</script>

<section>
  <p class="eyebrow">02 · Method</p>
  <h2>The strategy: plan, execute, explore</h2>

  <ol class="flow">
    {#each flowSteps as step}
      <FlowStep title={step.title} desc={step.desc} />
    {/each}
  </ol>

  <RulesCallout {rules} />
</section>

<style>
  .flow{counter-reset:step;margin:0;padding:0;list-style:none;}
</style>

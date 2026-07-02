<script>
  import CommandRow from './CommandRow.svelte';
  import { commands, shortcuts } from '../data/content.js';
</script>

<section>
  <p class="eyebrow">01 · In-session</p>
  <h2>Useful commands</h2>

  <div class="cmds">
    {#each commands as command}
      <CommandRow name={command.name} desc={command.desc} />
    {/each}
  </div>

  <p class="sub">Input shortcuts</p>
  <div class="cmds">
    {#each shortcuts as shortcut}
      <CommandRow glyph={shortcut.glyph} name={shortcut.name} desc={shortcut.desc} />
    {/each}
  </div>
</section>

<style>
  .cmds{
    display:flex;
    flex-direction:column;
    border-top:1px solid var(--line);
  }
</style>

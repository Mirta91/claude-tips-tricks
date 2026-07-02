<script>
  import FlowStep from './FlowStep.svelte';
  import RulesCallout from './RulesCallout.svelte';

  const principles = [
    'Config lives in git — <code>.claude/**</code> goes through PR review like any other code.',
    'Shared-vs-local split: <code>settings.json</code> (committed) vs. <code>settings.local.json</code> (gitignored, personal tokens).',
    'One named owner maintains the baseline.',
  ];

  const skills = [
    { name: '/workflow', tag: 'existing · commit as-is', desc: 'Navigation recipes for the large DSL files (<code>afo.ts</code>, <code>cranial.ts</code>, <code>TT.ts</code>, <code>CM.ts</code>). Uses <code>grep</code> + targeted reads — never reads whole files.' },
    { name: '/code-review', tag: 'new', desc: 'Runs lint + type-check, checks copyright headers on changed files, and flags project-specific issues: missing <code>$t()</code>/<code>i18n_o()</code>, missing <code>toRaw()</code> before Three.js/WASM, <code>any</code> usage, non-<code>import type</code>, unscoped styles.' },
    { name: '/new-plugin', tag: 'new', desc: 'Step-by-step checklist for adding a <code>FrontendPlugin</code> or <code>BackendPlugin</code>: create the class, add the copyright header, register in <code>frontendPluginConstructors</code>, wire into a workflow step, write a co-located test.' },
    { name: '/pr-prep', tag: 'new', desc: 'Pre-PR checklist: copyright headers on new files, <code>lint</code> + <code>type-check</code>, test-coverage reminder, and a drafted conventional commit message.' },
  ];

  const onboardingSteps = [
    { title: 'Pull', desc: '<code>git pull</code> — skills and settings appear automatically, no manual setup.' },
    { title: 'Keep tokens local', desc: 'Personal tokens stay in <code>.claude/settings.local.json</code>; Claude Code merges it with the shared <code>settings.json</code>.' },
    { title: 'Generate a ramp-up doc', desc: 'Run <code>/team-onboarding</code> — produces a personalized onboarding doc from the committed CLAUDE.md, skills, and config.' },
    { title: 'Try the skills', desc: 'Run <code>/code-review</code> on the current diff, <code>/workflow</code> on any DSL file.' },
  ];

  const planTasks = [
    { title: 'Task 1 — Commit design docs', desc: 'Track the design spec and this plan under <code>docs/superpowers/</code> so teammates can read the rationale.' },
    { title: 'Task 3 — Gitignore + settings.json', desc: 'Add the <code>.claude/settings.local.json</code> gitignore rule, create the shared <code>.claude/settings.json</code> allowlist, verify with <code>check-ignore</code> and a JSON parse, then commit.' },
    { title: 'Task 4 — Update CLAUDE.md', desc: 'Insert an "Available Skills" section listing the 4 skills and the local-only settings note, then commit CLAUDE.md to git for the first time.' },
    { title: 'Task 5 — Commit existing workflow skill', desc: 'The <code>/workflow</code> skill already exists locally with correct frontmatter — just <code>git add</code> it.' },
    { title: 'Task 6 — Create /code-review skill', desc: 'New SKILL.md: lint/type-check first, copyright header check on new files, then the project-specific rule table, output as <code>path:line: severity: problem. fix.</code>' },
    { title: 'Task 7 — Create /new-plugin skill', desc: 'New SKILL.md walking through FrontendPlugin vs BackendPlugin, file creation, registry, workflow wiring, and the test template.' },
    { title: 'Task 8 — Create /pr-prep skill', desc: 'New SKILL.md: copyright check → lint + type-check → test-coverage check → conventional commit message draft.' },
    { title: 'Task 9 — End-to-end verification', desc: 'Confirm all 6 files are tracked, <code>settings.local.json</code> stays gitignored, all 4 skills appear in the picker, and <code>/code-review</code> smoke-tests clean.' },
  ];

  const verification = [
    'A fresh <code>git clone</code> has all 4 skills available in Claude Code.',
    '<code>/code-review</code> on a diff with a missing copyright header flags it.',
    '<code>/pr-prep</code> runs lint + type-check and produces a commit message draft.',
    '<code>/new-plugin</code> walks through all 5 steps without requiring codebase knowledge.',
    '<code>settings.local.json</code> never appears in <code>git status</code> after running Claude.',
  ];

  const phase2Agents = [
    { name: 'code-reviewer', tag: 'read-only', desc: 'Reviews the current diff against project conventions (copyright, i18n, toRaw, scoped styles) and suggests fixes without applying them. Headless — can run in parallel for multi-dimension review.' },
    { name: 'treejs', tag: 'domain specialist', desc: 'Three.js / TresJS scene work, geometry, and plugin execution. Knows BVH raycasting, custom materials, shader imports, tween animations. Invoked for <code>geometryStore</code>, <code>viewportStore</code>, <code>src/materials/</code>, <code>*.glsl</code>.' },
    { name: 'workflow-json', tag: 'domain specialist', desc: 'Schema-aware editing of the DSL config files (<code>afo.ts</code>, <code>cranial.ts</code>, <code>TT.ts</code>, <code>CM.ts</code>). Validates Category → Step → Element structure. Enforces targeted grep + offset reads, never full-file reads.' },
  ];
</script>

<div class="back"><a href="#/">&larr; Tips &amp; Tricks</a></div>

<header class="doc-head">
  <p class="kicker">Design spec + implementation plan &middot; 2026-07-02</p>
  <h1>Team Claude Code Standardization</h1>
  <p class="lede">Commit a shared Claude Code baseline &mdash; <code>CLAUDE.md</code>, <code>settings.json</code>, and 4 skills &mdash; to <code>DHS_CADKit_Core</code> so every developer gets the same tooling automatically on <code>git pull</code>.</p>
  <div class="meta-row">
    <span>Author: Mirta Stefanac</span>
    <span>Status: Draft</span>
    <span>Scope: DHS_CADKit_Core (phase 1)</span>
  </div>
</header>

<section>
  <p class="eyebrow">01 &middot; Context</p>
  <h2>Why standardize</h2>
  <p class="p">All FE developers on the team use Claude Code, but each has their own configuration (or none at all). This means:</p>
  <ul class="plain">
    <li>Claude gives inconsistent advice because it doesn't know the project's shared conventions.</li>
    <li>Useful project-specific skills (e.g., the workflow DSL navigator) aren't shared.</li>
    <li>New developers have no onboarding path for Claude tooling.</li>
    <li>Pre-PR steps (copyright headers, lint, type-check) are done inconsistently.</li>
  </ul>
  <p class="p"><strong>Goal:</strong> Commit a shared Claude Code baseline to <code>DHS_CADKit_Core/</code> so every developer gets the same skills, the same project context, and consistent tool permissions &mdash; automatically, on <code>git pull</code>.</p>
  <p class="p"><strong>Non-goal:</strong> Committing secrets or personal auth tokens. Those stay in local <code>settings.local.json</code>, gitignored.</p>
</section>

<section>
  <p class="eyebrow">02 &middot; AI Sync</p>
  <h2>AI Sync Meeting &mdash; Preparation</h2>
  <p class="p"><strong>Goal of the meeting:</strong> Align the team on the shared Claude Code baseline before opening the PR.</p>

  <p class="sub">Agenda</p>
  <ol class="agenda">
    <li>
      <strong>Do we want this?</strong> &mdash; I volunteer to own it and make the initial PR. Others can add skills they're already using, enhance the CLAUDE.md, add agents later&hellip;
    </li>
    <li>
      <strong>Agree on principles:</strong>
      <RulesCallout rules={principles} />
    </li>
    <li>
      <strong>Walk through what's in Phase 1</strong> &mdash; CLAUDE.md, settings.json, 4 skills.
    </li>
    <li>
      <strong>Demo <code>/team-onboarding</code></strong> &mdash; once committed, we can run this slash command in Claude Code to generate a personalized ramp-up doc for any new dev!! <a href="https://claudelog.com/faqs/what-is-team-onboarding-in-claude-code/" target="_blank" rel="noopener">claudelog.com/faqs/what-is-team-onboarding-in-claude-code</a>
    </li>
    <li>
      <strong>Collect additions</strong> &mdash; ask teammates: what skills do you use? What should be shared? Any other ideas or concerns?
    </li>
  </ol>
</section>

<section>
  <p class="eyebrow">03 &middot; Layout</p>
  <h2>File structure</h2>
  <pre class="codeblock">DHS_CADKit_Core/
├── CLAUDE.md
└── .claude/
    ├── settings.json          (allowlist, no secrets)
    └── skills/
        ├── workflow/SKILL.md
        ├── code-review/SKILL.md
        ├── new-plugin/SKILL.md
        └── pr-prep/SKILL.md</pre>
  <p class="p footnote">Gitignored, stays local: <code>.claude/settings.local.json</code> &mdash; personal tokens, personal overrides.</p>
</section>

<section>
  <p class="eyebrow">04 &middot; Permissions</p>
  <h2>settings.json (committed, no secrets)</h2>
  <pre class="codeblock">{`{
  "permissions": {
    "allow": [
      "Bash(rtk:*)",
      "Bash(npm run lint)",
      "Bash(npm run type-check)",
      "Bash(npm run test:unit*)",
      "Bash(git *)",
      "Bash(gh pr*)",
      "Bash(grep *)",
      "Bash(find *)",
      "Bash(cat *)",
      "Skill(code-review)",
      "Skill(workflow)",
      "Skill(new-plugin)",
      "Skill(pr-prep)"
    ]
  }
}`}</pre>
  <p class="p footnote">Claude Code merges <code>settings.json</code> and <code>settings.local.json</code> automatically &mdash; each dev's personal overrides still apply.</p>
</section>

<section>
  <p class="eyebrow">05 &middot; Skills</p>
  <h2>Four skills, shared</h2>
  <div class="cards">
    {#each skills as skill}
      <div class="skill-card">
        <div class="skill-head">
          <h3>{skill.name}</h3>
          <span class="tag">{skill.tag}</span>
        </div>
        <p>{@html skill.desc}</p>
      </div>
    {/each}
  </div>
</section>

<section>
  <p class="eyebrow">06 &middot; Docs</p>
  <h2>CLAUDE.md changes</h2>
  <p class="p">Before committing, add two lines to the top of the "Superpowers" section: the 4 available skills with trigger phrases, and a note that <code>.claude/settings.local.json</code> is gitignored by design.</p>
  <pre class="codeblock">{`## Available Skills

- /workflow      — navigate & edit DSL files in src/assets/workflow/
- /code-review   — structured diff review against project conventions
- /new-plugin    — checklist for adding a FrontendPlugin / BackendPlugin
- /pr-prep       — copyright check + lint + type-check + commit message

Local-only: .claude/settings.local.json is gitignored — personal
auth tokens and personal Claude Code config go there.`}</pre>
</section>

<section>
  <p class="eyebrow">07 &middot; Proposal</p>
  <h2>Team message</h2>
  <div class="quote">
    <p><strong>Why:</strong> Claude gives each of us inconsistent advice because it doesn't know our shared conventions. This PR puts a shared baseline in git &mdash; project context, tool permissions, and 4 skills &mdash; so every developer gets the same Claude tooling on <code>git pull</code>.</p>
    <p><strong>What's in it:</strong></p>
    <ul class="plain">
      <li><code>CLAUDE.md</code> &mdash; project conventions, architecture, code rules</li>
      <li><code>.claude/settings.json</code> &mdash; shared tool permissions (no secrets)</li>
      <li><code>/workflow</code> &mdash; DSL file navigator (already existed locally, now shared)</li>
      <li><code>/code-review</code> &mdash; structured review against our conventions</li>
      <li><code>/new-plugin</code> &mdash; step-by-step plugin authoring checklist</li>
      <li><code>/pr-prep</code> &mdash; copyright check + lint + type-check + commit message</li>
    </ul>
    <p><strong>What's NOT in it:</strong> your personal auth token, personal <code>settings.local.json</code>. The gitignore rule keeps this safe automatically.</p>
    <p><strong>After merging:</strong> <code>git pull</code>, open Claude Code in Core, skills appear. Your existing <code>settings.local.json</code> still works &mdash; it merges with the shared settings.</p>
    <p><strong>Phase 2:</strong> role-based agents (reviewer, architect) for parallel/background work &mdash; once we've used the skills for a sprint and know what we actually need.</p>
  </div>
</section>

<section>
  <p class="eyebrow">08 &middot; Plan</p>
  <h2>Task breakdown</h2>
  <p class="p footnote">7 files, all config/docs &mdash; no source code changes. Committed to branch <code>NumberField-scrolling</code>, PR opened separately against <code>dev</code>.</p>
  <ol class="flow">
    {#each planTasks as task}
      <FlowStep title={task.title} desc={task.desc} />
    {/each}
  </ol>
</section>

<section>
  <p class="eyebrow">09 &middot; Onboarding</p>
  <h2>Per-developer, after merge</h2>
  <ol class="flow">
    {#each onboardingSteps as step}
      <FlowStep title={step.title} desc={step.desc} />
    {/each}
  </ol>
</section>

<section>
  <p class="eyebrow">10 &middot; Verification</p>
  <h2>Checklist</h2>
  <RulesCallout rules={verification} />
</section>

<section>
  <p class="eyebrow">11 &middot; Later</p>
  <h2>Phase 2 roadmap (out of scope for this plan)</h2>
  <p class="sub">Agents with distinct roles</p>
  <div class="cards">
    {#each phase2Agents as agent}
      <div class="skill-card">
        <div class="skill-head">
          <h3>{agent.name}</h3>
          <span class="tag">{agent.tag}</span>
        </div>
        <p>{@html agent.desc}</p>
      </div>
    {/each}
  </div>

  <p class="sub">Hooks</p>
  <ul class="plain">
    <li><strong>Pre-commit type-check</strong> &mdash; blocks the commit if type errors exist.</li>
    <li><strong>Copyright header enforcer</strong> &mdash; post-write hook, warns on new files missing the Ottobock header.</li>
    <li><strong>Post-commit summary</strong> &mdash; one-line commit summary for team Slack/PR description.</li>
  </ul>

  <p class="sub">Expansion</p>
  <ul class="plain">
    <li>Extend the pattern to <code>DHS_CADKit_Wrapper</code> once Core is proven.</li>
    <li>Consider a parent-level <code>.claude/</code> for settings shared across all subprojects.</li>
  </ul>
</section>

<style>
  .back{margin-bottom:28px;}
  .back a{
    font-family:"IBM Plex Mono",monospace;
    font-size:12.5px;
    color:var(--ink-soft);
    text-decoration:none;
    border-bottom:1px solid var(--line);
  }
  .back a:hover{color:var(--accent-deep);border-bottom-color:var(--accent);}

  .doc-head{margin-bottom:44px;}
  .kicker{
    font-family:"IBM Plex Mono",monospace;
    font-size:12px;font-weight:500;letter-spacing:0.22em;
    text-transform:uppercase;color:var(--accent);margin:0 0 14px;
  }
  .doc-head h1{
    font-family:"Space Grotesk",sans-serif;
    font-weight:700;font-size:clamp(30px,5.5vw,44px);
    line-height:1.05;letter-spacing:-0.02em;margin:0 0 16px;color:var(--ink);
  }
  .doc-head .lede{font-size:17px;color:var(--ink-soft);max-width:64ch;margin:0 0 20px;}
  .doc-head .lede :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:14.5px;
    background:var(--chip);color:var(--accent-deep);padding:1px 6px;border-radius:5px;
  }
  .meta-row{
    display:flex;gap:18px;flex-wrap:wrap;
    font-family:"IBM Plex Mono",monospace;font-size:12px;color:var(--ink-faint);
  }

  ol.agenda{margin:0 0 4px;padding-left:0;list-style:none;counter-reset:agenda;}
  ol.agenda > li{
    position:relative;
    counter-increment:agenda;
    padding:0 0 16px 30px;
    color:var(--ink-soft);
    font-size:15px;
  }
  ol.agenda > li:before{
    content:counter(agenda) ".";
    position:absolute;left:0;top:0;
    font-family:"IBM Plex Mono",monospace;font-weight:600;color:var(--accent);
  }
  ol.agenda > li :global(strong){color:var(--ink);font-weight:600;}
  ol.agenda > li :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:13px;
    background:var(--chip);color:var(--accent-deep);padding:1px 6px;border-radius:5px;
  }
  ol.agenda > li :global(a){color:var(--accent-deep);word-break:break-all;}
  ol.agenda > li :global(.rules){margin-top:10px;}

  .p{margin:0 0 12px;color:var(--ink-soft);font-size:15px;}
  .p :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:13.5px;
    background:var(--chip);color:var(--accent-deep);padding:1px 6px;border-radius:5px;
  }
  .footnote{font-size:13.5px;color:var(--ink-faint);}

  ul.plain{margin:0 0 12px;padding:0;list-style:none;}
  ul.plain li{position:relative;padding:5px 0 5px 20px;color:var(--ink-soft);font-size:15px;}
  ul.plain li:before{content:"\2013";position:absolute;left:0;color:var(--accent);}
  ul.plain li :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:13px;
    background:var(--chip);color:var(--accent-deep);padding:1px 6px;border-radius:5px;
  }
  ul.plain li :global(strong){font-weight:600;color:var(--ink);}

  .codeblock{
    background:var(--term);
    color:#D7E5DC;
    border-radius:12px;
    padding:20px 22px;
    font-family:"IBM Plex Mono",monospace;
    font-size:13px;
    line-height:1.55;
    overflow-x:auto;
    margin:0 0 12px;
    box-shadow:0 18px 40px -24px rgba(20,30,25,0.55);
  }

  .flow{counter-reset:step;margin:0 0 4px;padding:0;list-style:none;}

  .cards{display:flex;flex-direction:column;gap:16px;margin-bottom:12px;}
  .skill-card{
    background:var(--card);
    border:1px solid var(--line);
    border-radius:12px;
    padding:22px 24px;
  }
  .skill-head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:8px;}
  .skill-head h3{
    font-family:"IBM Plex Mono",monospace;
    font-weight:600;font-size:16px;margin:0;color:var(--accent-deep);
  }
  .tag{
    font-family:"IBM Plex Mono",monospace;font-size:11px;
    letter-spacing:0.06em;text-transform:uppercase;
    color:var(--accent);background:var(--accent-soft);
    padding:2px 8px;border-radius:20px;
  }
  .skill-card p{margin:0;color:var(--ink-soft);font-size:15px;}
  .skill-card p :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:13px;
    background:var(--chip);color:var(--accent-deep);padding:1px 6px;border-radius:5px;
  }

  .quote{
    background:var(--card);
    border-left:3px solid var(--accent);
    border-radius:0 10px 10px 0;
    padding:22px 26px;
  }
  .quote p{margin:0 0 12px;color:var(--ink-soft);font-size:15px;}
  .quote p:last-child{margin-bottom:0;}
  .quote :global(strong){color:var(--ink);font-weight:600;}
  .quote :global(code){
    font-family:"IBM Plex Mono",monospace;font-size:13px;
    background:var(--chip);color:var(--accent-deep);padding:1px 6px;border-radius:5px;
  }
</style>

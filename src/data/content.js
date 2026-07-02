export const commands = [
  { name: '/usage', desc: 'Check your rate limit.' },
  { name: '/cost', desc: 'Detailed token usage and cost stats for the session.' },
  { name: '/compact', desc: 'Compress the conversation to free up context on long sessions ( better use <em>/clear</em> paired with a <em>plan.md</em> ).' },
  { name: '/clear', desc: 'Clear the current session and reset context usage.' },
  { name: '/export', desc: 'Export the conversation to a text file. Takes an optional <em>[filename]</em>.' },
  { name: '/model', desc: 'Switch between models (Opus, Sonnet…).' },
  { name: '/copy', desc: "Copy Claude's last response to your clipboard as Markdown." },
  { name: '/statusline', desc: 'Customize the status line to show branch, folder, context usage, and more.' },
  { name: '/simplify', desc: 'Analyzes and reframes your recently modified code to reduce complexity and technical debt.' },
  { name: '/skills', desc: 'List all the skills you have available.' },
  { name: '/btw', desc: 'Ask a side question while Claude is still processing.' },
];

export const shortcuts = [
  { glyph: '|', name: 'Esc ×2', desc: 'Jump back to the last checkpoint.' },
  { glyph: '|', name: '!', desc: 'Enter shell mode straight from the Claude CLI.' },
  { glyph: '|', name: '@', desc: 'Mention filenames — easier for Claude to resolve than a bare filename.' },
];

export const flowSteps = [
  {
    title: 'Split the models by job',
    desc: 'Use different models for planning (Opus or Fable) and for executing (Sonnet). Each stage plays to a different strength.',
  },
  {
    title: 'Plan first, then hand off',
    desc: 'Always plan first and save it to <code>plan.md</code>. Start a fresh session to run the implementation — it saves a lot of tokens and produces better results. Shortcut: <code>opusplan</code> (or add it to <code>settings.json</code>).',
  },
  {
    title: 'Re-check the plan elsewhere',
    desc: 'Before building, sanity-check the research or plan with another AI tool — e.g. Perplexity or OpenAI Codex — to catch blind spots.',
  },
  {
    title: 'Index your context like a book',
    desc: 'Keep separate Claude files for separate concerns — architecture in one <code>claude.md</code>, components in another — so context stays scoped and legible.',
  },
  {
    title: 'Debug in writing',
    desc: 'While debugging, write a <code>DEBUG.md</code> for each attempt, then feed that file into a new session. The trail keeps each try clean and reproducible.',
  },
];

export const rules = [
  '<strong>Keep context under 40%.</strong> Never push past ~40% of session context usage — leaner context produces smarter results.',
  'Reach for <code>/compact</code> + <code>plan.md</code> before you let a session sprawl.',
  'A new session per implementation phase beats one long-running thread.',
];

export const plugins = [
  {
    name: 'RTK',
    tag: 'Rust Token Killer',
    desc: 'A CLI proxy that sits between an AI coding agent and your shell, filtering and compressing command output before it reaches the LLM context.',
    href: 'https://github.com/rtk-ai/rtk',
    linkText: 'github.com/rtk-ai/rtk',
  },
  {
    name: 'Superpowers',
    tag: 'Skills framework',
    desc: "An agentic skills framework plus an opinionated, TDD-heavy development methodology. Instead of jumping straight into code, the agent follows a structured workflow of composable skills that trigger automatically based on what you're doing.",
    href: 'https://github.com/obra/Superpowers',
    linkText: 'github.com/obra/Superpowers',
  },
  {
    name: 'Claude Design',
    tag: 'Design',
    desc: 'Works really well when you need to design something fast or get an idea off the ground.',
    href: 'https://claude.ai/design/',
    linkText: 'claude.ai/design',
  },
  {
    name: 'Context7',
    tag: 'Live docs · Upstash',
    desc: "Pulls up-to-date, version-specific library docs straight into the session instead of relying on training data — so Claude stops hallucinating stale API signatures. Exposes <code>resolve-library-id</code> to look up a library and <code>query-docs</code> to fetch docs for the exact version you're on.",
    href: 'https://claude.com/plugins',
    linkText: 'Install via /plugin · claude.com/plugins',
  },
  {
    name: 'TypeScript LSP',
    tag: 'Code intelligence · Official',
    desc: 'Gives Claude real language-server intelligence: jump to definitions, find references, inspect symbols, and catch type errors after edits. The first thing to install for a typed, large codebase like CADKit.',
    href: 'https://claude.com/plugins',
    linkText: 'Install via /plugin · claude.com/plugins',
  },
];

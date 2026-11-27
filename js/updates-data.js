/* 2026 Claude.ai updates dataset.
 * Every entry was checked against Anthropic's release notes or announcements
 * (support.claude.com, platform.claude.com, anthropic.com) on 2026-11-27.
 * Newest-first ordering is applied by app.js, so entries can be in any order.
 * `approx: true` means the month is confirmed but the exact day was not.
 */
window.UPDATES_META = { generated: '2026-11-27', source: 'Anthropic release notes and announcements' };

(function () {
  var NOTES = 'https://support.claude.com/en/articles/12138966-release-notes';
  var PLATFORM = 'https://platform.claude.com/docs/en/release-notes/overview';
  var MODELS = 'https://www.anthropic.com/news/models';
  var OPUS = 'https://www.anthropic.com/claude/opus';
  var NEWS = 'https://www.anthropic.com/news/announcements';

  window.CLAUDE_UPDATES = [
    {
      id: '2026-01-12-cowork-preview', date: '2026-01-12', category: 'Cowork & Agents',
      headline: 'Claude Cowork research preview on Claude Desktop',
      summary: 'Cowork, an agentic assistant for longer multi-step tasks, opened as a research preview in the macOS Claude Desktop app for Max plans.',
      bullets: ['macOS only at launch', 'Available to Max plans', 'Became the foundation for later Dispatch, memory and web/mobile releases'],
      url: NOTES
    },
    {
      id: '2026-01-29-structured-outputs', date: '2026-01-29', category: 'MCP & API',
      headline: 'Structured outputs are generally available on the Claude API',
      summary: 'Structured outputs left beta for Sonnet 4.5, Opus 4.5 and Haiku 4.5, with no beta header needed.',
      bullets: ['Expanded schema support', 'Lower grammar compilation latency', 'Simpler integration path'],
      url: PLATFORM
    },
    {
      id: '2026-02-05-opus-4-6', date: '2026-02-05', category: 'Models',
      headline: 'Claude Opus 4.6 launches',
      summary: 'A smarter Opus for coding, agents, vision and complex professional work, positioned for long-horizon agentic tasks.',
      bullets: ['Most capable Anthropic model at launch', 'Built for complex agentic and enterprise workflows', 'Does not support prefilling assistant messages in the API'],
      url: MODELS
    },
    {
      id: '2026-02-17-sonnet-4-6', date: '2026-02-17', category: 'Models',
      headline: 'Claude Sonnet 4.6 launches',
      summary: 'A full upgrade of Sonnet across coding, computer use, long reasoning, agent planning, knowledge work and design.',
      bullets: ['Improved agentic search with fewer tokens', 'Web search and fetch gained dynamic filtering on the API', 'Became the default for Free and Pro users'],
      url: MODELS
    },
    {
      id: '2026-03-11-office-addins', date: '2026-03-11', category: 'MCP & API',
      headline: 'Claude for Excel and PowerPoint add-ins improved, with skills',
      summary: 'The Office add-ins gained support for skills, and teams on Amazon Bedrock, Vertex AI or Microsoft Foundry can connect through an LLM gateway.',
      bullets: ['Skills now work inside the add-ins', 'Gateway support for cloud-hosted deployments'],
      url: NOTES
    },
    {
      id: '2026-03-17-cowork-thread', date: '2026-03-17', category: 'Cowork & Agents',
      headline: 'Persistent agent thread for Cowork',
      summary: 'Cowork gained a persistent thread so tasks can be managed from desktop and mobile, rolling out first to Max and then phased to Pro.',
      bullets: ['Hand a task from your phone to your desktop', 'Phased rollout across Pro and Max'],
      url: NOTES
    },
    {
      id: '2026-03-23-computer-use', date: '2026-03-23', category: 'Cowork & Agents',
      headline: 'Computer use research preview in Cowork and Claude Code, plus Dispatch improvements',
      summary: 'Claude can see and operate apps on your computer from Cowork and Claude Code as a research preview.',
      bullets: ['Works through the Claude Desktop app', 'Dispatch improvements for handing off tasks'],
      url: NOTES
    },
    {
      id: '2026-04-09-cowork-ga', date: '2026-04-09', category: 'Cowork & Agents',
      headline: 'Claude Cowork is generally available on macOS and Windows',
      summary: 'Cowork moved from research preview to general availability in the Claude Desktop app, with new controls for Enterprise teams.',
      bullets: ['Analytics API support and usage analytics', 'OpenTelemetry monitoring', 'Role-based access controls'],
      url: NOTES
    },
    {
      id: '2026-04-16-opus-4-7', date: '2026-04-16', category: 'Models',
      headline: 'Claude Opus 4.7 launches',
      summary: 'Stronger performance across coding, vision and complex multi-step tasks, with better instruction following than Opus 4.6.',
      bullets: ['High-resolution image input up to 2,576 px on the long edge', 'Powers Claude Design at launch'],
      url: OPUS
    },
    {
      id: '2026-04-17-claude-design', date: '2026-04-17', category: 'Cowork & Agents',
      headline: 'Claude Design launches from Anthropic Labs',
      summary: 'Collaborate with Claude to make designs, prototypes, slides and one-pagers. It can build a design system from your codebase and design files.',
      bullets: ['Research preview on Pro, Max, Team and Enterprise', 'Off by default for Enterprise until an admin enables it', 'Handoff bundle to pass finished designs to Claude Code'],
      url: 'https://www.anthropic.com/news/claude-design-anthropic-labs'
    },
    {
      id: '2026-04-29-claude-api-skill', date: '2026-04-29', category: 'MCP & API',
      headline: 'Claude API skill released',
      summary: 'An open-source Agent Skill that gives Claude current reference material for building on the Messages API and Claude Managed Agents.',
      bullets: ['Covers eight languages', 'Bundled with Claude Code', 'Available in the Anthropic skills repository'],
      url: PLATFORM
    },
    {
      id: '2026-05-19-self-hosted-sandboxes', date: '2026-05-19', category: 'MCP & API',
      headline: 'Self-hosted sandboxes for Claude Managed Agents',
      summary: 'Run tool execution on your own infrastructure as an alternative to Anthropic-hosted sandboxes.',
      bullets: ['Keeps tool execution inside your environment'],
      url: PLATFORM
    },
    {
      id: '2026-05-21-compliance-api', date: '2026-05-21', category: 'Policy & Security',
      headline: 'Claude works with more security and compliance tools',
      summary: 'Claude Compliance API integrations let IT and security teams govern Claude the way they govern the rest of their stack.',
      bullets: ['Integrations with notable security and compliance vendors'],
      url: NOTES
    },
    {
      id: '2026-05-28-opus-4-8', date: '2026-05-28', category: 'Models',
      headline: 'Claude Opus 4.8 launches',
      summary: 'Stronger across coding, agentic tasks and professional work, with the consistency to keep going on long-running tasks.',
      bullets: ['Task budgets, advisor tool and computer use support it', 'Fast mode as a research preview on the API'],
      url: OPUS
    },
    {
      id: '2026-06-02-mythos-access', date: '2026-06-02', category: 'Policy & Security',
      headline: 'Claude Mythos cybersecurity access expands under Project Glasswing',
      summary: 'Anthropic widened access to Claude Mythos Preview for trusted organizations working on defensive security. It is not a public release.',
      bullets: ['Limited to selected organizations', 'Part of Anthropic\'s Project Glasswing'],
      url: 'https://www.anthropic.com/glasswing'
    },
    {
      id: '2026-06-09-fable-5-mythos-5', date: '2026-06-09', category: 'Models',
      headline: 'Claude Fable 5 and Claude Mythos 5 launch',
      summary: 'The next generation of intelligence for the hardest knowledge work and coding problems. Fable 5 is the general release with safeguards; Mythos 5 is the restricted-access version.',
      bullets: ['Claude Fable 5 requires 30-day data retention on the API', 'Claude Managed Agents gained scheduled deployments the same day'],
      url: MODELS
    },
    {
      id: '2026-06-12-access-suspended', date: '2026-06-12', category: 'Policy & Security',
      headline: 'Access to Claude Fable 5 and Mythos 5 suspended',
      summary: 'Anthropic suspended access to both models to comply with U.S. Department of Commerce export controls.',
      bullets: ['Applied to all customers worldwide'],
      url: 'https://www.anthropic.com/news/fable-mythos-access'
    },
    {
      id: '2026-06-23-claude-tag', date: '2026-06-23', category: 'Cowork & Agents',
      headline: 'Claude Tag introduced',
      summary: 'A persistent team agent that works inside shared Slack channels.',
      bullets: ['Currently available on Slack'],
      url: NEWS
    },
    {
      id: '2026-06-30-sonnet-5', date: '2026-06-30', category: 'Models',
      headline: 'Claude Sonnet 5 launches',
      summary: 'Frontier performance across coding, agents and professional work at scale, aimed at lower-cost agent workflows.',
      bullets: ['Introductory API pricing of $2 / $10 per MTok later became the standard price'],
      url: MODELS
    },
    {
      id: '2026-07-01-access-restored', date: '2026-07-01', category: 'Policy & Security',
      headline: 'Access to Claude Fable 5 and Mythos 5 restored',
      summary: 'The Department of Commerce lifted the export controls on June 30 and Anthropic restored access on July 1.',
      bullets: ['Fable 5 returned to Claude Code the same day'],
      url: 'https://www.anthropic.com/news/fable-mythos-access'
    },
    {
      id: '2026-07-07-cowork-web-mobile', date: '2026-07-07', category: 'Cowork & Agents',
      headline: 'Claude Cowork on web and mobile',
      summary: 'Cowork is now available on web and mobile in addition to desktop, rolling out over several weeks starting with Max.',
      bullets: ['Chat and Cowork share one home for projects and artifacts', 'More plans to follow Max'],
      url: NOTES
    },
    {
      id: '2026-07-24-opus-5', date: '2026-07-24', category: 'Models',
      headline: 'Claude Opus 5 launches',
      summary: 'A step-change for the Opus tier with stronger coding, more capable agents and sharper professional work, at the same price as Opus 4.8.',
      bullets: ['$5 / $25 per million input / output tokens', 'Default model for Max subscribers', 'Mid-conversation tool changes entered beta on the API'],
      url: OPUS
    },
    {
      id: '2026-08-10-sonnet-5-pricing', date: '2026-08-10', category: 'MCP & API',
      headline: 'Sonnet 5 introductory pricing becomes permanent',
      summary: 'The $2 / $10 per MTok introductory price for Claude Sonnet 5 is now the standard price; the planned September increase to $3 / $15 will not happen.',
      bullets: [],
      url: PLATFORM
    },
    {
      id: '2026-08-18-playground', date: '2026-08-18', category: 'MCP & API',
      headline: 'Workbench is now the playground in the Claude Console',
      summary: 'The legacy Workbench was sunset and replaced by the playground in the Claude Console.',
      bullets: [],
      url: PLATFORM
    },
    {
      id: '2026-08-19-computer-browser-toolsets', date: '2026-08-19', category: 'MCP & API',
      headline: 'Computer use and browser use toolsets on the Claude API',
      summary: 'New computer and browser toolsets work with Fable 5, Mythos 5, Opus 5, Sonnet 5 and Opus 4.8, and reached Google Cloud the next day.',
      bullets: ['Toolset versions computer_toolset_20260801 and browser_toolset_20260801'],
      url: PLATFORM
    },
    {
      id: '2026-08-25-memory-cowork', date: '2026-08-25', category: 'Cowork & Agents',
      headline: 'Memory in Cowork, editable topics and a sensitive topics setting',
      summary: 'Memory now works across chat and Cowork in the cloud. Everything Claude remembers is listed as Topics that you can edit or delete.',
      bullets: ['See Topics in Settings > Memory', 'New setting for sensitive topics'],
      url: NOTES
    },
    {
      id: '2026-09-01-fable-5-1', date: '2026-09-01', category: 'Models',
      headline: 'Claude Fable 5.1 and Claude Mythos 5.1 launch',
      summary: 'Both models support a 1M token context window by default, 128k max output and always-on adaptive thinking.',
      bullets: ['API price of $10 / $50 per MTok for Fable 5.1, with cache reads cut to $0.25', 'Available on the Claude API and major cloud platforms'],
      url: NOTES
    },
    {
      id: '2026-09-mobile-interactive-apps', date: '2026-09-01', approx: true, category: 'Desktop & Mobile',
      headline: 'Claude mobile app connects to fully interactive apps',
      summary: 'Pull up live charts, sketch diagrams and build shareable assets, all rendered visually inside your conversation on mobile.',
      bullets: ['Listed in the September 2026 release notes; exact day not confirmed'],
      url: NOTES
    },
    {
      id: '2026-09-16-create-anywhere', date: '2026-09-16', category: 'Cowork & Agents',
      headline: 'Create designs, decks and docs in any conversation',
      summary: 'You can now make designs, decks and docs directly in a chat without switching products.',
      bullets: [],
      url: NOTES
    },
    {
      id: '2026-09-22-opus-5-5', date: '2026-09-22', category: 'Models',
      headline: 'Claude Opus 5.5 launches',
      summary: 'Performs at the level of Fable 5.1 on most work and costs about 40% less to run than Opus 5 on typical workloads.',
      bullets: ['First Opus model with Fable-class safeguards for cybersecurity, biology and anti-distillation', 'Leads in agentic coding and knowledge work'],
      url: OPUS
    },
    {
      id: '2026-09-28-sonnet-5-5', date: '2026-09-28', category: 'Models',
      headline: 'Claude Sonnet 5.5 launches',
      summary: 'A clear upgrade over Sonnet 5 that runs 30%+ faster and costs up to 30% less for most work.',
      bullets: [],
      url: NEWS
    },
    {
      id: '2026-10-07-haiku-5-5', date: '2026-10-07', category: 'Models',
      headline: 'Claude Haiku 5.5 launches',
      summary: 'The fastest, cheapest and most capable small model Anthropic has released, built for high-volume, cost-sensitive tasks.',
      bullets: [],
      url: NOTES
    },
    {
      id: '2026-10-21-claude-duet', date: '2026-10-21', category: 'Cowork & Agents',
      headline: 'Claude Duet research preview for Pro and Max',
      summary: 'A new app where Claude works as a proactive agent, opened as a research preview for Pro and Max users.',
      bullets: ['See Anthropic\'s "Introducing Claude Duet" post for details'],
      url: NOTES
    },
    {
      id: '2026-10-21-api-version', date: '2026-10-21', category: 'MCP & API',
      headline: 'Claude API version 2026-10-21',
      summary: 'A new API version with SDK and CLI changes. Anthropic published a migration guide covering the upgrade.',
      bullets: ['Claude Tag API entered beta for Enterprise on Sep 28', 'Organization webhooks added to the Admin API in beta'],
      url: PLATFORM
    },
    {
      id: '2026-11-03-text-watermark', date: '2026-11-03', category: 'Policy & Security',
      headline: 'Anthropic text watermark on Claude-generated text',
      summary: 'Text from Claude Mythos 5, Opus 4.7 and Sonnet 4.6 carries Anthropic\'s text watermark on the platforms listed in the Help Center.',
      bullets: ['Details in "How Claude marks AI-generated content"'],
      url: PLATFORM
    },
    {
      id: '2026-11-05-enterprise-controls', date: '2026-11-05', category: 'Policy & Security',
      headline: 'New security and admin controls for Claude Enterprise',
      summary: 'Claude Enterprise added a security center, inference hooks, centralized management and extra access controls, several in beta.',
      bullets: ['Governed prompts can be held for an AI security server verdict before inference'],
      url: NOTES
    },
    {
      id: '2026-11-06-one-claude', date: '2026-11-06', category: 'Cowork & Agents',
      headline: 'Claude Cowork and chat become one Claude',
      summary: 'A unified experience is rolling out gradually to Pro and Max on web, desktop and mobile. Chats, Cowork tasks, projects, connectors and skills carry over.',
      bullets: [],
      url: NOTES
    },
    {
      id: '2026-11-06-project-tags', date: '2026-11-06', category: 'Policy & Security',
      headline: 'Track spend by cost code with project tags (beta)',
      summary: 'Eligible Enterprise organizations can tag projects with charge codes or client-matter numbers and see spend by tag.',
      bullets: ['Beta for Enterprise'],
      url: NOTES
    },
    {
      id: '2026-11-09-fable-5-2', date: '2026-11-09', category: 'Models',
      headline: 'Claude Fable 5.2 and Claude Mythos 5.2 launch',
      summary: 'Anthropic\'s most capable models for daunting technical work, with up to 30% faster output than version 5.1 and a 20% lower price for Fable.',
      bullets: ['Fable 5.2 API price: $8 / $40 per MTok', 'Optional Fast mode: up to 2.5x faster at $16 / $80', 'Fable is the generally available version; Mythos is for verified organizations'],
      url: 'https://www.anthropic.com/news/announcements'
    },
    {
      id: '2026-11-09-fable-5-2-claude-code', date: '2026-11-09', category: 'Claude Code',
      headline: 'Fable 5.2 arrives in Claude Code with /fast',
      summary: 'The fable alias in Claude Code points to Fable 5.2 from version 2.1.321 onward. Fast mode is available in Claude Code.',
      bullets: ['Run claude update, then /model fable', 'Default effort is medium in Claude apps and Claude Code', 'Older Claude Code versions silently keep Fable 5.1'],
      url: 'https://code.claude.com/docs/en/changelog'
    },
    {
      id: '2026-11-12-claude-meetings', date: '2026-11-12', category: 'Cowork & Agents',
      headline: 'Claude Meetings beta for Team and Enterprise',
      summary: 'Add Claude to a Google Meet call as a visible participant that takes notes, answers questions and builds docs, whiteboards and slides during the call.',
      bullets: ['Beta on Team and Enterprise', 'Available in Claude and Claude Desktop'],
      url: NOTES
    },
    {
      id: '2026-11-17-release-channels', date: '2026-11-17', category: 'Desktop & Mobile',
      headline: 'Choose a release channel in Claude Desktop',
      summary: 'Pick which version of Claude Desktop you get when the app updates.',
      bullets: ['Stable is the default and updates less often, after more testing', 'Latest gets a new version about once a day'],
      url: NOTES
    }
  ];
})();

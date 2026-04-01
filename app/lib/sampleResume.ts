export const defaultResume = `# Gibson Chu
Product Manager | Platform, Operations & Internal Systems
Brooklyn, NYC · gibsontchu@gmail.com · github.com/milovex

---

I build tools that help people think less about tooling. Spent the last two years making an AI write better code than me, then pretending that was the plan all along. Most productive when slightly confused.

## EXPERIENCE

### Product Engineer — Anthropic (Claude Code)
2023 — Present
- Designed the slash command system that ships with every Claude Code session
- Built the permission model so the AI can edit your files without ruining your day
- Reduced first-run-to-first-commit time by 40% by removing onboarding steps nobody finished
- Wrote the hooks system that lets users run shell commands before and after tool calls

### Product Engineer — Anthropic (Claude)
2022 — 2023
- Shipped the artifact rendering pipeline — the thing that lets Claude show you code and run it
- Prototyped the conversation branching UI that became the basis for editing messages
- Spent three weeks optimizing streaming latency; users noticed in hours, which was nice

### Frontend Engineer — Replit
2020 — 2022
- Built the multiplayer cursor system that made collaborative coding feel like a Google Doc
- Migrated the editor from Monaco to CodeMirror 6 without anyone filing a bug, somehow
- Owned the mobile web experience; made a terminal usable on a phone, which shouldn't work but does

## EDUCATION

### BS in Computer Science — UC Berkeley
Focus on programming languages and developer tools
Senior project: a Git GUI that your parents could use (they couldn't, but almost)

## SKILLS

TypeScript · React · Rust · Node · Systems thinking · CLI design · Making demos that accidentally ship · Reading other people's code without flinching · Knowing when the feature is done
`

const shuffleResumes = [
  `# Maya Okonkwo
Senior Product Designer | Design Systems & Growth
San Francisco, CA · maya.okonkwo@hey.com · dribbble.com/mayaoko

---

I make products that feel obvious in retrospect. Spent three years at a fintech startup learning that users don't read, then another two at a growth-stage B2B company learning that they really don't read. Now I help teams design for the actual humans, not the imagined ones.

## EXPERIENCE

### Senior Product Designer — Linear
2023 — Present
- Redesigned the issue detail view; reduced time-to-close by 22% without A/B testing a single shade of blue
- Built and shipped the design system token layer that finally made dark mode not a nightmare
- Partnered with engineering to create a component library used across 4 product areas
- Mentored two junior designers; both shipped major features within 6 months

### Product Designer — Brex
2021 — 2023
- Led end-to-end design for the corporate card onboarding flow (zero to funded in 8 minutes)
- Created the motion design language still in use across all Brex surfaces
- Ran 40+ usability sessions; found out nobody uses the feature everyone was proud of

### UX Designer — IDEO
2019 — 2021
- Shipped research-to-prototype in 3 weeks for a healthcare client; prototype became the product
- Facilitated design sprints for Fortune 500 teams who had never whiteboarded before

## EDUCATION

### BFA in Interaction Design — California College of the Arts
Thesis: Designing for Cognitive Load in High-Stakes Financial Decisions

## SKILLS

Figma · Protopie · Framer · User research · Usability testing · Design systems · Motion design · Stakeholder alignment · Making engineers love designers
`,

  `# Tariq Bashir
ML Engineer | LLMs, Infra & Applied Research
Seattle, WA · tariq@ml.dev · github.com/tariqb

---

I build the infrastructure that makes machine learning teams move faster. Started in academic research, realized I liked shipping things, and have been sitting at the research-production boundary ever since. Happiest when a 3-line config change cuts training time in half.

## EXPERIENCE

### Staff ML Engineer — Cohere
2022 — Present
- Rebuilt the fine-tuning pipeline; reduced job setup time from 2 days to 45 minutes
- Led a 4-person team that shipped multilingual embeddings used by 200+ enterprise customers
- Designed the evaluation harness that became the standard for all new model releases
- Reduced training compute costs by 31% through smarter batching and gradient checkpointing

### ML Engineer — Waymo
2020 — 2022
- Trained and deployed perception models for long-tail edge cases in adverse weather
- Built the data labeling quality pipeline that caught 40% more annotation errors
- Contributed to the simulation infrastructure; helped scale synthetic data generation 10x

### Research Engineer — Allen Institute for AI
2018 — 2020
- Co-authored two papers on few-shot learning for NLP tasks (cited 300+ times combined)
- Built the open-source evaluation toolkit adopted by 15+ research teams

## EDUCATION

### MS in Computer Science — University of Washington
Focus: Machine Learning and Natural Language Processing

### BS in Mathematics — MIT

## SKILLS

Python · PyTorch · JAX · CUDA · Distributed training · MLOps · Kubernetes · Evaluation design · Technical writing · Knowing when to stop training
`,

  `# Sofia Reyes
Founder & CEO
Austin, TX · sofia@patchwork.so · linkedin.com/in/sofiareyes

---

I've started two companies — one failed quietly, one got acquired. The second one taught me more. Currently building Patchwork, a tool that helps distributed teams stay aligned without another meeting. Previously a PM, before that an engineer, before that a philosophy major who learned to code.

## EXPERIENCE

### Founder & CEO — Patchwork
2022 — Present
- Raised $3.2M seed from Andreessen Horowitz and First Round Capital
- Grew from 0 to 4,200 paying teams in 18 months, $180K MRR
- Hired and managed a team of 11 across engineering, design, and growth
- Negotiated and closed enterprise contracts with three Fortune 1000 companies

### VP of Product — Notion
2020 — 2022
- Launched the Notion API (public beta to GA); 50,000 integrations built in year one
- Owned the enterprise tier; grew it from $2M to $18M ARR in 18 months
- Built and led a 12-person product team across three time zones

### Product Manager — Stripe
2018 — 2020
- Shipped Stripe Billing; led a cross-functional team of 8 engineers, 2 designers
- Reduced payment failure rates by 14% through smarter retry logic
- Ran pricing experiments that increased revenue per customer by 11%

## EDUCATION

### BA in Philosophy — Yale University
Minor in Computer Science. Should have been the other way around.

## SKILLS

Product strategy · Fundraising · B2B GTM · Hiring · 0-to-1 product · Enterprise sales · P&L ownership · Convincing engineers to care about the roadmap
`,
]

export function getShuffledResume(): string {
  return shuffleResumes[Math.floor(Math.random() * shuffleResumes.length)]
}

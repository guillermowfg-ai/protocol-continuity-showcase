# AI-Native Build Workflow

This project was not built by asking one tool to do everything. It was built through a governed orchestration workflow in which each tool was selected according to its strengths, with human judgment remaining the final authority.

## Workflow Hierarchy

1. Human product authority
2. ChatGPT / GPT-5.6
3. Codex
4. Specialized execution tools
5. Verification and Git checkpoints

```mermaid
flowchart TD
  A["Human vision and governance"] --> B["ChatGPT / GPT-5.6: architecture, specifications and review"]
  B --> C["Codex: implementation, audit and integration"]
  C --> D["Specialized tools"]
  D --> E["Blender"]
  D --> F["Python"]
  D --> G["React Three Fiber / Three.js"]
  D --> H["Git / PowerShell"]
  D --> I["Node / Vite"]
  E --> J["Human QA, commit, tag and rollback checkpoint"]
  F --> J
  G --> J
  H --> J
  I --> J
```

## Human Product Authority

The founder defined the problem, product vision, companion identity, continuity model, consent boundaries, safety principles, visual direction and acceptance criteria. The founder reviewed visual and technical outputs, approved or rejected each checkpoint, and retained responsibility for product decisions, safety boundaries and repository checkpoints.

Human governance was not automated away. The AI-native workflow amplified a domain-driven founder, but did not remove human responsibility.

## ChatGPT / GPT-5.6 Role

ChatGPT and GPT-5.6 were used for product reasoning, architecture, risk analysis, workflow design, specification writing, acceptance criteria, reviewer critique, prompt construction and bounded structured synthesis in the showcase.

In the runtime, GPT-5.6 is used only by the optional server-side destination synthesis path. The deterministic showcase remains the default path.

## Codex Role

Codex was the primary code implementation tool for this sanitized showcase. Its responsibilities included repository inspection, scoped editing, implementation, technical correction, code review, security and contract review, documentation, linting and build verification, Git-aware checkpoints, integration of specialized outputs and regression analysis.

Codex functioned as the unifying code-governance and integration layer across specialized outputs. It did not replace founder judgment, product authority or final review.

## Specialized Execution Tools

- Blender: specialized 3D asset-authoring and GLB export environment.
- Three.js, React Three Fiber and Drei: browser runtime for the real GLB preview.
- Git: branches, commits, annotated tags, rollback boundaries and auditable checkpoints.
- Node and Vite: local runtime, build process and same-origin server boundary.
- PowerShell: controlled local commands, workspace verification and Git operations.
- Python: deterministic image and asset inspection or processing where required.

When procedural application code was not the appropriate medium for producing the intended sculptural form, the workflow selected Blender as the specialized asset-authoring environment. Codex remained the unifying engineering layer for automation, validation, export handling and browser integration.

## Verification And Checkpoints

Each checkpoint used non-destructive local verification before handoff. The recurring checks included branch and tag verification, working-tree review, linting, production builds, handoff contract verification, secret scans, asset-integrity checks and browser smoke tests where practical.

Git branches and annotated tags created rollback boundaries. No remote is configured in this local repository at the time of this final package.

## Broader Production Workflow Beyond This Sanitized Showcase

These tools belong to the broader The Protocol production workflow. They are not all active dependencies or connected services in the sanitized Build Week runtime.

- Supabase: broader-product authentication, database, backend and RLS work.
- Stripe: broader-product payments and subscription work.
- GitHub: future public repository publication, collaboration, remote review and CI/CD boundary.
- Lovable: selective rapid product-surface prototyping and visual exploration.
- Codex: repository inspection, integration, audit, correction, hardening, testing and controlled implementation.
- Blender: premium companion 3D production pipeline.
- Python and PowerShell: local automation, probes, asset handling and verification.

Lovable is used selectively for rapid visual prototyping and product-surface exploration. Codex remains the primary engineering authority for repository inspection, integration, security review, correction, testing and controlled implementation.

These tools are not competitors in this workflow. They occupy different parts of the product-development system, with Codex acting as the code-governance and integration layer.

## Built Through An AI-Native Founder Workflow

The Protocol was directed by a solo, non-programmer founder who defined the product vision, companion identity, continuity model, consent boundaries, safety principles, visual direction and acceptance criteria.

ChatGPT helped translate that direction into architecture, specifications, governance and implementation plans. Codex executed bounded engineering work, repository inspection, testing, documentation and controlled iteration under human review.

Built by one non-programmer founder using ChatGPT and Codex as an AI-native product and engineering workflow, with human judgment governing product decisions, safety boundaries and every repository checkpoint.

## Official OpenAI References Used

- Codex manual fetched through the OpenAI docs skill: `https://developers.openai.com/codex/codex-manual.md`
- Codex developer overview: `https://developers.openai.com/`
- Responses API reference: `https://developers.openai.com/api/reference/resources/responses/methods/create`
- GPT-5.6 model guidance: `https://developers.openai.com/api/docs/guides/latest-model`
- Structured Outputs guide: `https://developers.openai.com/api/docs/guides/structured-outputs`
- Speech generation guide: `https://developers.openai.com/api/docs/guides/text-to-speech`
- Realtime guide: `https://developers.openai.com/api/docs/guides/realtime`
- Build Week page: `https://openai.com/build-week/`

# OpenAI Academy Codex 101 Lab

This repository is an OpenAI Academy lab based on an OpenAI starter project. It contains a Next.js website introducing `AGENTS.md` and showing examples of its use.

The source course is [Codex 101: Introduction and Onboarding](https://academy.openai.com/en/public/clubs/builders-etkn1/resources/codex-101-introduction-and-onboarding-2026-03-18).

The starter project is credited to OpenAI. The repository includes the [MIT license](./LICENSE), which carries the notice `Copyright (c) 2025 OpenAI`.

## Product names and logos

Product names and logos belong to their respective owners. They are included for identification purposes only. This project is an independent educational project and is not affiliated with or endorsed by the companies mentioned.

## Technology

- Next.js `16.1.0` with the Pages Router and Turbopack
- React `19.2.3`
- TypeScript (`typescript` version range `5`)
- Tailwind CSS `4.1.11`
- pnpm `9.15.1`, selected through Corepack

## Requirements

- Node.js. `package.json` does not declare a required Node.js version in `engines.node`.
- Corepack, to run the pnpm version specified by `packageManager`.

## Install dependencies

From the project root, install using the existing lockfile:

```bash
corepack pnpm@9.15.1 install --frozen-lockfile
```

## Run the development server

```bash
corepack pnpm@9.15.1 dev
```

The `dev` script runs `next dev --turbopack`.

## Checks

```bash
corepack pnpm@9.15.1 lint
corepack pnpm@9.15.1 typecheck
```

These scripts run ESLint (`eslint .`) and TypeScript (`tsc --noEmit`).

## Completed Lab Work

- Repository analysis and architecture review
- Added a reusable TypeScript typecheck command
- Updated project-specific AGENTS.md instructions
- Configured the development environment

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **new/empty repository** (`corvex-website`) initialized for development. The repository currently contains only configuration files.

## Repository Structure

```
corvex-website/
├── .claude/
│   └── settings.local.json    # Local Claude Code permissions
└── CLAUDE.md                  # This file
```

## Git Status

- **Branch**: `master` (no commits yet)
- **Remote**: Not configured
- **Initial commit**: Not yet made

## Development Setup

### Initialize the Repository

```bash
# Make initial commit
git add .
git commit -m "Initial commit"

# Add remote origin (when ready)
git remote add origin <repository-url>
git push -u origin master
```

### Available Commands

Since this is a fresh repository, no build/lint/test commands are configured yet. As you add project files, update this section with:

- **Build**: `npm run build` / `pnpm build` / `yarn build`
- **Lint**: `npm run lint` / `pnpm lint`
- **Test**: `npm test` / `pnpm test`
- **Dev server**: `npm run dev` / `pnpm dev`

## Current Configuration

### `.claude/settings.local.json`
Contains allowed Bash commands for git operations in this repository.

## Nearby Projects

For reference, other projects in the user directory:
- **`genisyn-website`**: Minimal project with package.json pointing to Town-Trip repo
- **`Storm-Breaker`**: Python/PHP security tool (not a website project)
- **`everything-claude-code`**: Claude Code plugin collection (in Downloads)

---

*Update this file as the project evolves with actual build commands, architecture details, and development workflows.*

---

## Skill Installation: UI UX Pro Max

This repository can use the **UI UX Pro Max** skill for design intelligence. To install:

### Option 1: Claude Marketplace (Recommended)
Run these commands in your terminal:
```bash
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

### Option 2: CLI Installation
```bash
npm install -g ui-ux-pro-max-cli
uipro init --ai claude
```

### Option 3: Global Install
```bash
npm install -g ui-ux-pro-max-cli
uipro init --ai claude --global
```
This installs to `~/.claude/skills/`

### Prerequisites
- Python 3.x required for design system commands
- The skill provides design intelligence for building professional UI/UX across multiple platforms and frameworks
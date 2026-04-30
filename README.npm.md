# Agent Resilience

The infrastructure your AI agent didn't know it needed. 3 skills, automated recovery, zero manual debugging.

## Quick Start

```bash
npx skills add kumaraswamys28/agent-resilience
```

## What's Included

| Skill | What it does |
|------|-------------|
| **error-recovery** | Automated error classification, retry strategies, circuit breakers |
| **context-guardian** | Proactive context monitoring, compaction, lossless retrieval |
| **loop-interrupt** | Automatic loop detection and intervention strategies |

## Why This Matters

Most skills are documentation. These skills **do the work**.

| Existing Skills | Agent Resilience |
|--------------|-----------------|
| "How to debug" guides | **Automated error recovery** |
| Reactive debugging | **Proactive context monitoring** |
| Manual loop detection | **Automatic intervention** |

## Installation

### Skills CLI (Recommended)

```bash
npx skills add kumaraswamys28/agent-resilience
```

### APM

```bash
apm install kumaraswamys28/agent-resilience
```

### Manual

```bash
# OpenCode
cp -r .opencode/skills/* ~/.config/opencode/skills/

# Claude Code
cp -r .claude/skills/* ~/.claude/skills/

# Cursor
cp -r .cursor/skills/* ~/.cursor/skills/

# GitHub Copilot
cp -r .github/skills/* .github/skills/
```

## Usage

Once installed, invoke skills in your agent:

```
skill: error-recovery
skill: context-guardian
skill: loop-interrupt
```

## Supported Tools

- OpenCode
- Claude Code
- Cursor
- GitHub Copilot
- Codex CLI
- Gemini CLI
- Any agent supporting the Skills specification

## License

MIT
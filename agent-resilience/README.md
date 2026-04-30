# Agent Resilience

The infrastructure your AI agent didn't know it needed. 3 skills, automated recovery, zero manual debugging.

> **Quick start:** `npx skills add kumaraswamys28/agent-resilience`

## Why Agent Resilience?

Most agent skills teach *how* to debug. They're documentation. When your agent fails at 3AM, those docs don't help—the agent is already stuck.

Agent Resilience is different. These skills **do the work**:

- **error-recovery** — Classifies errors, retries with backoff, implements circuit breakers
- **context-guardian** — Monitors context, compacts before overflow, maintains retrieval pointers  
- **loop-interrupt** — Detects repetitive patterns, intervenes automatically

## What's Included

### The Skills

| Skill | What it does | Problems solved |
|------|-------------|-----------------|
| **error-recovery** | Automated error classification, retry strategies, circuit breakers | Error propagation (87%), Runtime reliability (96%) |
| **context-guardian** | Proactive context monitoring, compaction, lossless retrieval | Context overflow (98%), Memory retrieval (92%) |
| **loop-interrupt** | Automatic loop detection and intervention strategies | Emergent behavior (96%), Debugging (93%) |

### What happens automatically

```javascript
// error-recovery detects this:
error_classify(error) → { category: "network", recoverable: true, max_retries: 5 }

// context-guardian monitors this:
context_status() → { tokens: 45000, percent_used: 85%, mode: "pre-emptive" }

// loop-interrupt catches this:
detect_loop({ lookback_calls: 10 }) → { loop_detected: true, type: "tool_repeat" }
```

## Installation

### Option 1: Skills CLI (Recommended)

```bash
npx skills add kumaraswamys28/agent-resilience
```

### Option 2: APM (Agent Package Manager)

```bash
apm install kumaraswamys28/agent-resilience
```

### Option 3: Manual Installation

```bash
# OpenCode
cp -r agent-resilience/error-recovery ~/.config/opencode/skills/
cp -r agent-resilience/context-guardian ~/.config/opencode/skills/
cp -r agent-resilience/loop-interrupt ~/.config/opencode/skills/

# Claude Code
cp -r agent-resilience/error-recovery ~/.claude/skills/
cp -r agent-resilience/context-guardian ~/.claude/skills/
cp -r agent-resilience/loop-interrupt ~/.claude/skills/

# Cursor
cp -r agent-resilience/error-recovery ~/.cursor/skills/
cp -r agent-resilience/context-guardian ~/.cursor/skills/
cp -r agent-resilience/loop-interrupt ~/.cursor/skills/

# GitHub Copilot
cp -r agent-resilience/error-recovery .github/skills/
cp -r agent-resilience/context-guardian .github/skills/
cp -r agent-resilience/loop-interrupt .github/skills/
```

## Usage

Once installed, skills activate automatically when they detect issues. You can also invoke manually:

```
skill: error-recovery
skill: context-guardian
skill: loop-interrupt
```

## Why This Matters

| Existing Skills | Agent Resilience |
|--------------|-----------------|
| "How to debug" guides | **Automated error recovery** |
| Reactive debugging | **Proactive context monitoring** |
| Manual loop detection | **Automatic intervention** |
| Documentation | **Active infrastructure** |

## Supported Tools

- OpenCode
- Claude Code
- Cursor
- GitHub Copilot
- Codex CLI
- Gemini CLI
- Any agent supporting the Skills specification

## The Problem Space

We analyzed 20+ categories of AI agent failures. Three problems dominate:

| Problem | Severity | What happens |
|---------|----------|--------------|
| **Context Window Overflow** | 98% | Agent loses conversation history, degrades in quality |
| **Unpredictable Emergent Behavior** | 96% | Agents get stuck in loops, repeating same actions |
| **Error Propagation in Chains** | 87% | One failure cascades through entire pipeline |

The tools exist. GitHub has repos. But they're **passive**—they document, they don't act.

## License

MIT — Use freely, modify, distribute.

---

**Stop debugging. Start building.** Agent Resilience handles the infrastructure so your agent can focus on the work.
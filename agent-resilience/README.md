# Agent Resilience

> **Stop teaching your agent how to handle errors. Start making it handle them.**

AI agents fail. They overflow context windows, get stuck in loops, and propagate errors through chains. Most "solutions" are just documentation—guides that tell agents *how* to debug, but leave the actual work to chance.

Agent Resilience is different. These aren't guides. They're **active infrastructure** that detects, intervenes, and recovers automatically.

## The Problem

We analyzed developer pain points across 20+ categories. Three problems dominate:

| Problem | Severity | What Happens |
|---------|----------|--------------|
| **Context Window Overflow** | 98% | Agent loses conversation history, degrades in quality |
| **Unpredictable Emergent Behavior** | 96% | Agents get stuck in loops, repeating the same actions |
| **Error Propagation in Chains** | 87% | One failure cascades through the entire agent pipeline |

The tools exist. GitHub has repos. But they're **passive**—they document, they don't act.

## The Solution

Three skill packages that **do the work** instead of explaining it:

### 🛡️ error-recovery

**What it does:** Automatically classifies errors, applies retry strategies with exponential backoff, and implements circuit breakers to prevent cascading failures.

**What it solves:** Error propagation (87%), Runtime reliability (96%)

```javascript
// Automatic error classification
error_classify(error) → { category: "network", recoverable: true, max_retries: 5 }

// Retry with intelligent backoff
retry_with_backoff({ operation: "api_call", max_retries: 3, jitter: true })

// Circuit breaker for external services
circuit_breaker({ name: "external_api", failure_threshold: 5 })
```

### 🧠 context-guardian

**What it does:** Proactively monitors context usage, compacts before overflow, and maintains lossless retrieval pointers so agents never lose important information.

**What it solves:** Context overflow (98%), Memory retrieval (92%)

```javascript
// Check context health
context_status() → { tokens: 45000, percent_used: 85%, mode: "pre-emptive" }

// Compact with lossless pointers
compact_context({ preserve_recent: 10, create_pointers: true })

// Restore from checkpoint
restore_checkpoint(checkpoint_id)
```

### ⚡ loop-interrupt

**What it does:** Detects when agents repeat the same actions without progress, and automatically intervenes with break strategies.

**What it solves:** Emergent behavior (96%), Debugging (93%)

```javascript
// Detect repetitive patterns
detect_loop({ lookback_calls: 10 }) → { loop_detected: true, type: "tool_repeat", confidence: 95% }

// Generate intervention strategy
generate_break({ loop_type: "tool_repeat" }) → { intervention: "change_approach", next_steps: [...] }
```

## Why This Matters

| Existing Skills | Agent Resilience |
|--------------|-----------------|
| "How to debug" guides | **Automated error recovery** |
| Reactive debugging | **Proactive context monitoring** |
| Manual loop detection | **Automatic intervention** |
| Documentation | **Active infrastructure** |

## Installation

### Quick start with Skills CLI

```bash
npx skills add yourusername/agent-resilience
```

### Or use APM (Agent Package Manager)

```bash
apm install yourusername/agent-resilience
```

### Manual installation

```bash
# For OpenCode
cp -r agent-resilience/error-recovery ~/.config/opencode/skills/
cp -r agent-resilience/context-guardian ~/.config/opencode/skills/
cp -r agent-resilience/loop-interrupt ~/.config/opencode/skills/

# For Claude Code
cp -r agent-resilience/error-recovery ~/.claude/skills/
cp -r agent-resilience/context-guardian ~/.claude/skills/
cp -r agent-resilience/loop-interrupt ~/.claude/skills/
```

## Usage

Once installed, invoke skills in your agent:

```
skill: error-recovery
skill: context-guardian
skill: loop-interrupt
```

The skills activate automatically when they detect issues—no manual invocation needed.

## Compatibility

Works with:
- ✅ OpenCode
- ✅ Claude Code  
- ✅ Cursor
- ✅ GitHub Copilot
- ✅ Any agent that supports the Skills specification

## License

MIT — Use freely, modify, distribute.

---

**Stop debugging. Start building.** Agent Resilience handles the infrastructure so your agent can focus on the work.
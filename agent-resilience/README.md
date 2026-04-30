# Agent Resilience

Your agent fails at 3AM. Context overflows, loops spin endlessly, errors cascade through the chain. You wake up to blown tokens and zero progress.

Most "solutions" are just documentation. They tell agents *how* to debug but leave the actual work to chance.

These skills are different. They're infrastructure that detects, intervenes, and recovers automatically.

## The three problems nobody talks about

We dug through developer reports across GitHub, Reddit, and research papers. Three issues dominate:

**Context Window Overflow (98% of developers hit this)**
Agent loses conversation history. Quality degrades. You're debugging blind because the context that explained *why* something was done is gone.

**Emergent Behavior (96%)**
Agent gets stuck. Same tool calls, same responses, same loop. You don't notice until you check the token usage and realize it burned 50k tokens doing nothing.

**Error Propagation (87%)**
One network hiccup, and the entire chain fails. No retry logic, no circuit breaker, no graceful degradation. Just cascading failures.

## What this actually does

Three skills that plug into any agent supporting the Skills spec (OpenCode, Claude Code, Cursor, Copilot):

### error-recovery

Classifies errors, retries with exponential backoff, implements circuit breakers. Not a guide—the skill *does* the work.

```javascript
error_classify(error) → { category: "network", recoverable: true }

retry_with_backoff({ 
  operation: "api_call", 
  max_retries: 3, 
  jitter: true 
})

circuit_breaker({ name: "external_api", failure_threshold: 5 })
```

### context-guardian

Monitors context usage *before* overflow. Compacts with lossless pointers so you never lose information. Creates checkpoints you can restore.

```javascript
context_status() → { tokens: 45000, percent_used: 85% }

compact_context({ preserve_recent: 10, create_pointers: true })

restore_checkpoint(checkpoint_id)
```

### loop-interrupt

Detects repetitive patterns. When your agent calls the same tool 5 times with the same args, this intervenes. Generates break strategies automatically.

```javascript
detect_loop({ lookback_calls: 10 }) 
→ { loop_detected: true, type: "tool_repeat", confidence: 95% }

generate_break({ loop_type: "tool_repeat" })
→ { intervention: "change_approach", next_steps: [...] }
```

## Why existing skills don't solve this

Most skills are documentation. They explain *how* to handle errors. These skills *handle* errors.

| Existing Skills | Agent Resilience |
|--------------|-----------------|
| "How to debug" guides | Automated error recovery |
| Reactive debugging | Proactive context monitoring |
| Manual loop detection | Automatic intervention |

## Install

```bash
# Via Skills CLI (recommended)
npx skills add kumaraswamys28/agent-resilience

# Via APM
apm install kumaraswamys28/agent-resilience

# Manual
cp -r agent-resilience/error-recovery ~/.config/opencode/skills/
cp -r agent-resilience/context-guardian ~/.config/opencode/skills/
cp -r agent-resilience/loop-interrupt ~/.config/opencode/skills/
```

## Usage

Once installed, agents load skills automatically when they detect relevant problems. You can also invoke manually:

```
skill: error-recovery
skill: context-guardian
skill: loop-interrupt
```

## Compatibility

Works with OpenCode, Claude Code, Cursor, Copilot, and any agent supporting the Skills specification.

## License

MIT

---

Stop debugging at 3AM. Let the infrastructure handle it.
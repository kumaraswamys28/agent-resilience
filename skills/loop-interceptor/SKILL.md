---
name: loop-interceptor
description: Automatic detection and intervention for repetitive agent behavior patterns. Detects loops before they consume excess tokens and suggests break strategies.
---

# Loop Interceptor

This skill automatically detects when an agent is stuck in a repetitive pattern and intervenes to break the loop.

## When to Use

Use this skill when:
- The agent is making the same tool calls repeatedly
- Reasoning is circular without progress
- The same error is being encountered multiple times
- Progress has stalled for multiple iterations

## Detection Patterns

Loop Interceptor identifies these loop types:

| Pattern | Detection | Intervention |
|---------|-----------|--------------|
| `tool_repeat` | Same tool called 3+ times with similar args | Suggest alternative approach |
| `command_repeat` | Same bash command executed multiple times | Check output, suggest fix |
| `reasoning_loop` | Same reasoning pattern repeating | Challenge assumption |
| `file_cycle` | Read/write same files repeatedly | Identify root cause |
| `error_spin` | Same error occurring consecutively | Change strategy |

## Usage

Invoke this skill when you suspect a loop:

```
skill: loop-interceptor
```

### Detection Functions

```javascript
// Analyze recent tool calls for patterns
detect_loop({
  lookback_calls: 10,
  similarity_threshold: 0.8
}) → {
  loop_detected: boolean,
  loop_type: "tool_repeat" | "command_repeat" | "reasoning_loop" | "file_cycle" | "error_spin",
  confidence: number,
  evidence: string[],
  suggested_break: string
}

// Check if current approach is making progress
check_progress({
  baseline_state: <state>,
  current_state: <state>,
  max_iterations: 10
}) → {
  making_progress: boolean,
  stuck_indicators: string[],
  recommendations: string[]
}
```

### Intervention Functions

```javascript
// Generate a break strategy
generate_break({
  loop_type: "tool_repeat",
  context: <current_context>
}) → {
  intervention: "change_approach" | "restart_section" | "seek_human" | "timeout",
  description: string,
  next_steps: string[]
}

// Log and track loop occurrences
log_loop({
  loop_type: string,
  attempts: number,
  actions_taken: string[]
}) → loop_id
```

## Automatic Detection

Loop Interceptor monitors these signals:

1. **Tool call similarity** - Compare recent tool calls for repetition
2. **Output pattern analysis** - Detect when outputs are similar/empty
3. **State convergence** - Check if state is changing between iterations
4. **Error repetition** - Track repeated error messages
5. **Token efficiency** - Measure output value per token

## Intervention Strategies

When a loop is detected, automatically apply:

### For Tool Repeats
- Suggest alternative tool
- Check if tool is working as expected
- Propose breaking the task into smaller steps

### For Command Repeats
- Verify command succeeded
- Check if output was properly consumed
- Suggest adding error handling

### For Reasoning Loops
- Challenge the current assumption
- Ask "what if we're wrong?"
- Suggest alternative approach

### For Error Spins
- Step back and re-diagnose
- Try different error recovery strategy
- Request human input if critical

## Loop Detection Example

```
Iteration 1: Read file src/utils.ts
Iteration 2: Read file src/utils.ts
Iteration 3: Read file src/utils.ts

→ Detected: tool_repeat pattern
→ Confidence: 95%
→ Evidence: Same tool, same args, 3 times
→ Intervention: Check if file exists, validate tool output
```

## Configuration

Customize detection thresholds:

```javascript
configure_interceptor({
  tool_repeat_threshold: 3,
  command_repeat_threshold: 2,
  similarity_threshold: 0.8,
  max_iterations_before_alert: 10,
  auto_intervene: true,
  seek_human_at: 5
})
```

## Best Practices

- Enable auto-intervention for production sessions
- Set reasonable thresholds based on task complexity
- Log all loops for pattern analysis
- Seek human input after multiple intervention failures
- Use checkpoints to enable recovery from loops
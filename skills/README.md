# Brain Agent Skills

A collection of installable skill packages that solve critical AI agent infrastructure problems: error recovery, context management, and loop detection.

## Skills Included

| Skill | Description | Problems Solved |
|-------|-------------|-----------------|
| **error-recovery-kit** | Automated error classification, retry strategies, and graceful recovery | Error propagation (87%), Runtime reliability (96%) |
| **context-guardian** | Proactive context monitoring and automatic compaction before overflow | Context overflow (98%), Memory retrieval (92%) |
| **loop-interceptor** | Automatic detection and intervention for repetitive agent behavior patterns | Emergent behavior (96%), Debugging (93%) |

## Problems Addressed

These skills target the top unsolved problems in AI agent development:

1. **Context Window Overflow (98%)** - Context Guardian proactively monitors and compacts
2. **Unpredictable Emergent Behavior (96%)** - Loop Interceptor detects and breaks patterns
3. **Error Propagation in Chains (87%)** - Error Recovery Kit classifies and recovers automatically

## Installation

### Via npx (Interactive)

```bash
npx brain-skills
```

This runs an interactive installer that lets you:
- Select which skills to install
- Choose install location (global/project)

### Via APM (Agent Package Manager)

```bash
apm install brain/skills#error-recovery-kit
apm install brain/skills#context-guardian
apm install brain/skills#loop-interceptor
```

### Manual Installation

Copy each skill to your agent's skills directory:

```bash
# For OpenCode
cp -r skills/error-recovery-kit ~/.config/opencode/skills/
cp -r skills/context-guardian ~/.config/opencode/skills/
cp -r skills/loop-interceptor ~/.config/opencode/skills/

# For Claude Code
cp -r skills/error-recovery-kit ~/.claude/skills/
cp -r skills/context-guardian ~/.claude/skills/
cp -r skills/loop-interceptor ~/.claude/skills/
```

## Usage

Once installed, invoke skills when needed:

```
skill: error-recovery-kit
skill: context-guardian
skill: loop-interceptor
```

Each skill provides functions for automated operations:

### Error Recovery Kit
- `error_classify()` - Classify error type and recovery strategy
- `retry_with_backoff()` - Execute with automatic retries
- `recover_gracefully()` - Fallback when retries fail
- `circuit_breaker()` - Prevent cascading failures

### Context Guardian
- `context_status()` - Check current usage
- `compact_context()` - Compress with lossless pointers
- `create_checkpoint()` - Save recovery point
- `retrieve_from_pointer()` - Restore original content

### Loop Interceptor
- `detect_loop()` - Identify repetitive patterns
- `check_progress()` - Measure if making progress
- `generate_break()` - Create intervention strategy
- `log_loop()` - Track loop occurrences

## What Makes These Unique

Unlike existing skills that just teach agents "how to debug", these skills **automatically do** the infrastructure tasks:

| Existing Skills | These Skills |
|-----------------|--------------|
| "How to debug" guides | Automated error recovery |
| Reactive debugging | Proactive context monitoring |
| Manual loop detection | Automatic intervention |

## License

MIT
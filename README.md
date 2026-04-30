# Brain Agent Skills

A collection of installable skill packages for AI coding agents that solve critical infrastructure problems.

## Skills

| Skill | Description |
|-------|-------------|
| **error-recovery-kit** | Automated error classification, retry strategies, circuit breaker |
| **context-guardian** | Proactive context monitoring, compaction, lossless retrieval |
| **loop-interceptor** | Automatic loop detection and intervention |

## Install

```bash
npx brain-skills
```

This runs an interactive installer that asks:
- Which skills to install
- Where to install (global or project)

## Manual Install

```bash
npm install brain-skills
npx brain-skills
```

## Usage

After installation, invoke skills in your agent:

```
skill: error-recovery-kit
skill: context-guardian
skill: loop-interceptor
```

## License

MIT
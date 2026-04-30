---
name: error-recovery-kit
description: Automated error classification, retry strategies, and graceful recovery for AI agent operations. Detects error patterns and applies intelligent recovery without human intervention.
---

# Error Recovery Kit

This skill provides automated error recovery capabilities for AI agent operations.

## When to Use

Use this skill when:
- A tool call fails with an error
- A network request fails
- An API returns an error response
- A command exits with non-zero status
- You need to implement retry logic with backoff

## Error Classification

This skill automatically classifies errors into categories:

| Category | Patterns | Recovery Strategy |
|----------|----------|-------------------|
| `network` | ECONNREFUSED, ETIMEDOUT, ENOTFOUND, 429, 500-599 | Exponential backoff, max 5 retries |
| `auth` | 401, 403, token expired, permission denied | Refresh credentials, retry once |
| `validation` | 400, 422, schema error, type error | Fix payload, retry once |
| `rate_limit` | 429, rate exceeded | Wait and retry with backoff |
| `transient` | timeout, temporary failure | Retry with delay |
| `fatal` | 404, 410, critical failure | Fail gracefully, report |

## Usage

Invoke this skill to handle errors automatically:

```
skill: error-recovery-kit
```

The skill provides these capabilities:

### 1. Error Classification

Classify any error to determine the appropriate recovery strategy:

```
error_classify(<error_message>) → {
  category: "network" | "auth" | "validation" | "rate_limit" | "transient" | "fatal",
  recoverable: boolean,
  retry_recommended: boolean,
  max_retries: number
}
```

### 2. Retry with Backoff

Execute operations with automatic retry and backoff:

```
retry_with_backoff({
  operation: "api_call",
  max_retries: 3,
  initial_delay_ms: 1000,
  max_delay_ms: 30000,
  backoff_multiplier: 2,
  jitter: true
})
```

### 3. Graceful Degradation

When all retries fail, implement graceful degradation:

```
recover_gracefully({
  operation: "fetch_data",
  fallback: "cached_data",
  error: <error>,
  report: true
})
```

### 4. Circuit Breaker

Prevent cascading failures with circuit breaker pattern:

```
circuit_breaker({
  name: "external_api",
  failure_threshold: 5,
  recovery_timeout_ms: 60000,
  half_open_max_calls: 3
})
```

## Error Response Format

When recovery succeeds or fails, return structured information:

```json
{
  "status": "recovered" | "degraded" | "failed",
  "error_type": "network",
  "attempts": 3,
  "total_time_ms": 2500,
  "recovered_value": <value> | null,
  "fallback_used": boolean
}
```

## Example Workflow

```
1. Attempt operation
2. If error → error_classify(error)
3. If recoverable → retry_with_backoff
4. If still fails → recover_gracefully
5. If degraded → use fallback, log warning
6. If fatal → report to user, stop operation
```

## Best Practices

- Always classify errors before deciding on recovery
- Use exponential backoff with jitter to prevent thundering herd
- Implement circuit breakers for external services
- Log all recovery attempts for debugging
- Set appropriate timeouts for operations
- Always have a fallback when possible
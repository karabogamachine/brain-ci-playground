# 🧠 Brain CI Playground

Test repository for [Brain CI](https://github.com/karabogamachine/brain-ci) - an AI-powered regression detection system.

## What is Brain CI?

Brain CI learns from your past bugs and prevents them from recurring. When you submit a PR, it:

1. **Déjà Vu Scan** - Compares your code changes against known bug patterns
2. **Quality Gates** - Runs SonarQube checks (complexity, duplication, etc.)
3. **AI Audit** - LLM review for subtle issues
4. **Verdict** - AUTO_MERGE ✅ | HUMAN_REVIEW 👀 | BLOCK 🚫

## Try It Out

### 1. Create a "good" PR

```typescript
// Add a new feature with proper error handling
export function safeDivide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}
```

→ Brain CI will likely return `AUTO_MERGE ✅`

### 2. Create a "bad" PR (known bug pattern)

```typescript
// This matches the "error-swallow" pattern in Brain CI's memory
try {
  doSomethingRisky();
} catch (e) {
  // Silent catch - Brain CI will flag this!
}
```

→ Brain CI will return `BLOCK 🚫` with "Déjà Vu: error-swallow"

### 3. Create an "uncertain" PR

```typescript
// Complex logic that AI should review
export function processData(data: any) {
  return data?.nested?.deeply?.value ?? defaultValue;
}
```

→ Brain CI might return `HUMAN_REVIEW 👀`

## Project Structure

```
├── src/
│   ├── user-service.ts     # Sample user management
│   └── payment-service.ts  # Sample payment processing
├── tests/
│   └── user-service.test.ts
├── .github/workflows/
│   └── brain-ci.yml        # Brain CI integration
└── package.json
```

## Running Locally

```bash
npm install
npm test
npm run lint
```

## Brain CI Verdicts

| Verdict | Meaning | Action |
|---------|---------|--------|
| ✅ AUTO_MERGE | All checks passed | Safe to merge |
| 👀 HUMAN_REVIEW | AI uncertain | Manual review recommended |
| 🚫 BLOCK | Matches known bug | Do not merge |

## Learn More

- [Brain CI Documentation](https://github.com/karabogamachine/brain-ci)
- [Dashboard](http://185.246.113.248:3001) (Grafana)

# 🧪 Test Setup Instructions

## Quick Test Installation

To run the tests, install the testing dependencies:

```bash
npm install
```

## Run Tests

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch
```

## Test Coverage

The test suite includes:

- ✅ **Database utilities** (`isCacheFresh` function)
- ✅ **Environment variable handling**
- ✅ **Error handling**
- ✅ **Type safety**

## Test Files

- `__tests__/lib/db.test.ts` - Database utility tests
- `jest.config.js` - Jest configuration
- `jest.setup.js` - Test setup

## What the Tests Verify

1. **Cache freshness logic** works correctly
2. **Environment variables** are handled properly
3. **Error cases** are handled gracefully
4. **Type safety** is maintained

## Running Individual Tests

```bash
# Run specific test file
npm test __tests__/lib/db.test.ts

# Run with verbose output
npm test -- --verbose
```

## Test Output Example

```
 PASS  __tests__/lib/db.test.ts
  Database utilities
    isCacheFresh
      ✓ returns false when Supabase is not configured
      ✓ returns false when NEXT_PUBLIC_SUPABASE_URL is undefined
      ✓ returns a boolean value

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

---

**Note:** Tests are designed to work without a live Supabase connection, making them suitable for CI/CD environments.

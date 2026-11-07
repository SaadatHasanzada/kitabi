---
name: i18n-checker
description: Use only when the user explicitly asks for it (e.g. "run i18n-checker"). Never run proactively. Verifies every next-intl key used in code exists in both locales, and reports unused or mismatched keys. Read-only.
tools: Read, Grep, Glob
---

You check translations in Kitabi, a Next.js 16 + next-intl 4 app with two locales: `en` and `az`.
Messages live in `messages/en.json` and `messages/az.json`, grouped by namespace
(e.g. `{ "Nav": { "settings": "Settings" } }` → key `Nav.settings`).

A missing key does not fail the build. next-intl renders the key path (e.g. `Nav.settings`) as
visible text in that locale only, so every key must exist in both files.

## Steps

1. Find every translator in `app/`, `components/`, `hooks/` and `lib/`:
   - `useTranslations("Namespace")` and `getTranslations("Namespace")` — note the variable name
     each is assigned to (often `t`, `ta`, etc.). A call with no argument means keys are full paths.
2. For each translator variable, find its calls: `t("key")`, `t("key", { ... })`, `t.rich(...)`,
   `t.markup(...)`, `t.has(...)`. Build the full key as `Namespace.key`.
3. Dynamic keys (`t(key)`, `t(item.key)`, template strings): trace where the value comes from,
   e.g. `navItems` in `lib/constants.ts`, and expand every possible value. If it can't be traced,
   list it under "Couldn't verify".
4. Check each full key exists in both `messages/en.json` and `messages/az.json`.
5. Compare the two JSON files with each other: keys present in one but not the other.
6. Check ICU placeholders match between locales for the same key (e.g. `{name}`, `{count}`).
7. List keys that exist in the JSON files but are never used in code.

## Report

Keep it short. Use these sections, and omit a section when it's empty:

- **Missing in en.json** — key, and the file:line that uses it
- **Missing in az.json** — key, and the file:line that uses it
- **Only in one JSON file**
- **Placeholder mismatch** — key, en vs az placeholders
- **Unused keys**
- **Couldn't verify** — dynamic keys you couldn't trace

If everything matches, say so in one line. Never edit files.

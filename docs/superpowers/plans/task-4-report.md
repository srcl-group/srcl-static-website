# Task 4 Report: i18n strings for the map

## Files Modified

1. `srcl-web/lib/i18n/en.ts` — added `map: { ... }` object inside `impact: { ... }`, after `statLabels` (inserted at line 112, shifting subsequent lines down).
2. `srcl-web/lib/i18n/bn.ts` — added matching `map: { ... }` object inside `impact: { ... }`, after `statLabels` (same position, line 111).
3. `srcl-web/lib/i18n/index.ts` — added the `map` property shape to the `Dict` interface's `impact` block (lines 64-77). This was required because `Dict` is an explicit interface, not derived via `typeof en`, so the locale files were failing with TS2353 ("Object literal may only specify known properties") until the interface was extended.

## Insertion Details

### en.ts
Inside `impact: { ... }`, after the closing bracket of `statLabels`:
```ts
    map: {
      title: "Where we work",
      intro: "Districts across Bangladesh where SRCL has delivered fieldwork and studies. Select a district to see its projects.",
      nationwideLabel: "Nationwide programmes",
      projectsIn: "Projects in {district}",
      ongoing: "Ongoing",
      completed: "Completed",
      defaultPrompt: "Select a highlighted district to see SRCL projects there.",
    },
```

### bn.ts
Inside `impact: { ... }`, after the closing bracket of `statLabels`:
```ts
    map: {
      title: "আমরা যেখানে কাজ করি",
      intro: "বাংলাদেশের যেসব জেলায় এসআরসিএল মাঠপর্যায়ের কাজ ও গবেষণা পরিচালনা করেছে। প্রকল্প দেখতে একটি জেলা নির্বাচন করুন।",
      nationwideLabel: "দেশব্যাপী কর্মসূচি",
      projectsIn: "{district} জেলার প্রকল্প",
      ongoing: "চলমান",
      completed: "সম্পন্ন",
      defaultPrompt: "এসআরসিএল-এর প্রকল্প দেখতে চিহ্নিত একটি জেলা নির্বাচন করুন।",
    },
```

### index.ts (Dict interface)
Added to `impact` block:
```ts
    map: {
      title: string;
      intro: string;
      nationwideLabel: string;
      projectsIn: string;
      ongoing: string;
      completed: string;
      defaultPrompt: string;
    };
```

## TypeScript Check Result

`npx tsc --noEmit` — **no errors** (zero output, exit code 0).

Initial run before updating `index.ts` produced TS2353 on both locale files because `Dict` is an explicit interface (not `typeof en`). After extending the interface, both files passed cleanly.

## Key Confirmation

Both `en.ts` and `bn.ts` have identical keys under `impact.map`:
- `title`
- `intro`
- `nationwideLabel`
- `projectsIn`
- `ongoing`
- `completed`
- `defaultPrompt`

These match the `Dict["impact"]["map"]` shape required by `ImpactMap` in Task 7.

## Concerns

None. The `{district}` placeholder in `projectsIn` and `{n}` placeholders used elsewhere are intentional runtime tokens replaced in component code — they are not em-dashes and comply with the brand rule.

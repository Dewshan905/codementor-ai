import type { SupportedLanguage } from "@codementor/shared";

export const languageOptions: Array<{ value: SupportedLanguage; label: string }> = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "php", label: "PHP" },
  { value: "ruby", label: "Ruby" },
  { value: "cpp", label: "C++" },
  { value: "sql", label: "SQL" },
  { value: "other", label: "Other" }
];

export const starterCodeByLanguage: Record<SupportedLanguage, string> = {
  javascript: `function sum(items) {\n  let total = 0;\n  for (const item of items) {\n    total += item;\n  }\n  return total;\n}`,
  typescript: `type User = { id: string; name: string };\n\nfunction formatUser(user: User) {\n  return user.name.trim().toUpperCase();\n}`,
  python: `def total(items):\n    total_value = 0\n    for item in items:\n        total_value += item\n    return total_value`,
  java: `public class MathUtils {\n  public int sum(int[] values) {\n    int total = 0;\n    for (int value : values) {\n      total += value;\n    }\n    return total;\n  }\n}`,
  csharp: `public static class MathUtils {\n  public static int Sum(int[] values) {\n    var total = 0;\n    foreach (var value in values) {\n      total += value;\n    }\n    return total;\n  }\n}`,
  go: `func Sum(values []int) int {\n  total := 0\n  for _, value := range values {\n    total += value\n  }\n  return total\n}`,
  rust: `fn sum(values: &[i32]) -> i32 {\n    values.iter().sum()\n}`,
  php: `<?php\nfunction sum(array $values): int {\n    $total = 0;\n    foreach ($values as $value) {\n        $total += $value;\n    }\n    return $total;\n}`,
  ruby: `def sum(values)\n  values.reduce(0, :+)\nend`,
  cpp: `#include <vector>\n\nint sum(const std::vector<int>& values) {\n  int total = 0;\n  for (int value : values) {\n    total += value;\n  }\n  return total;\n}`,
  sql: `SELECT customer_id, COUNT(*) AS order_count\nFROM orders\nGROUP BY customer_id\nORDER BY order_count DESC;`,
  other: `// Paste the code you want reviewed here.`
};

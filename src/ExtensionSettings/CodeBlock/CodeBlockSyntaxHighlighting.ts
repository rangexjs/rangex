import type {
  CodeBlockLanguageDefinition,
  CodeBlockThemeDefinition,
} from "@rangex/syntax-highlighter-shiki";

/*
 * Single source of truth for every language/theme this demo supports — the worker's highlighter
 * core (`.load`) and the CodeBlock adapter's UI options (`.value`/`.label`) are both derived from
 * this list, so they can't drift apart. Each `load` is a static, literal dynamic import so the
 * bundler only ever emits chunks for what's listed here, not Shiki's full catalog.
 */
export const codeBlockLanguageDefinitions: CodeBlockLanguageDefinition[] = [
  { value: "bash", label: "Bash", load: () => import("shiki/langs/bash.mjs") },
  { value: "c", label: "C", load: () => import("shiki/langs/c.mjs") },
  { value: "cpp", label: "C++", load: () => import("shiki/langs/cpp.mjs") },
  { value: "csharp", label: "C#", load: () => import("shiki/langs/csharp.mjs") },
  { value: "css", label: "CSS", load: () => import("shiki/langs/css.mjs") },
  { value: "dart", label: "Dart", load: () => import("shiki/langs/dart.mjs") },
  { value: "go", label: "Go", load: () => import("shiki/langs/go.mjs") },
  { value: "html", label: "HTML", load: () => import("shiki/langs/html.mjs") },
  { value: "java", label: "Java", load: () => import("shiki/langs/java.mjs") },
  {
    value: "javascript",
    label: "JavaScript",
    load: () => import("shiki/langs/javascript.mjs"),
  },
  { value: "json", label: "JSON", load: () => import("shiki/langs/json.mjs") },
  {
    value: "kotlin",
    label: "Kotlin",
    load: () => import("shiki/langs/kotlin.mjs"),
  },
  {
    value: "markdown",
    label: "Markdown",
    load: () => import("shiki/langs/markdown.mjs"),
  },
  { value: "php", label: "PHP", load: () => import("shiki/langs/php.mjs") },
  {
    value: "python",
    label: "Python",
    load: () => import("shiki/langs/python.mjs"),
  },
  { value: "ruby", label: "Ruby", load: () => import("shiki/langs/ruby.mjs") },
  { value: "rust", label: "Rust", load: () => import("shiki/langs/rust.mjs") },
  { value: "sql", label: "SQL", load: () => import("shiki/langs/sql.mjs") },
  {
    value: "swift",
    label: "Swift",
    load: () => import("shiki/langs/swift.mjs"),
  },
  { value: "tsx", label: "TSX", load: () => import("shiki/langs/tsx.mjs") },
  {
    value: "typescript",
    label: "TypeScript",
    load: () => import("shiki/langs/typescript.mjs"),
  },
];

export const codeBlockThemeDefinitions: CodeBlockThemeDefinition[] = [
  {
    value: "catppuccin-mocha",
    label: "Catppuccin Mocha",
    load: () => import("shiki/themes/catppuccin-mocha.mjs"),
  },
  {
    value: "dark-plus",
    label: "Dark+",
    load: () => import("shiki/themes/dark-plus.mjs"),
  },
  {
    value: "dracula",
    label: "Dracula",
    load: () => import("shiki/themes/dracula.mjs"),
  },
  {
    value: "github-dark",
    label: "GitHub Dark",
    load: () => import("shiki/themes/github-dark.mjs"),
  },
  {
    value: "github-light",
    label: "GitHub Light",
    load: () => import("shiki/themes/github-light.mjs"),
  },
  {
    value: "light-plus",
    label: "Light+",
    load: () => import("shiki/themes/light-plus.mjs"),
  },
  {
    value: "monokai",
    label: "Monokai",
    load: () => import("shiki/themes/monokai.mjs"),
  },
  { value: "nord", label: "Nord", load: () => import("shiki/themes/nord.mjs") },
  {
    value: "one-dark-pro",
    label: "One Dark Pro",
    load: () => import("shiki/themes/one-dark-pro.mjs"),
  },
  {
    value: "solarized-dark",
    label: "Solarized Dark",
    load: () => import("shiki/themes/solarized-dark.mjs"),
  },
  {
    value: "solarized-light",
    label: "Solarized Light",
    load: () => import("shiki/themes/solarized-light.mjs"),
  },
  {
    value: "tokyo-night",
    label: "Tokyo Night",
    load: () => import("shiki/themes/tokyo-night.mjs"),
  },
];

# 🛠️ DevDock

- Just a agenerated overview cause am lazy to plan and type all
- name was thought by myself tho •ᴗ•

> A full-stack developer toolkit — Vue 3 frontend + NestJS backend — giving developers fast, reliable tools without leaving their workflow.

---

## 📋 Table of Contents

- [Architecture Overview](#-architecture-overview)
- [Stack Decisions](#-stack-decisions)
- [Status Legend](#status-legend)
- [🔐 Security & Encoding](#-security--encoding-tools)
- [🧪 Data & Formatting](#-data--formatting-tools)
- [🧾 Text Utilities](#-text-utilities)
- [🌐 Web & Frontend](#-web--frontend-tools)
- [⚙️ Code Utilities](#️-code-utilities)
- [🔢 Dev Productivity](#-dev-productivity-tools)
- [🌍 Network & Server Tools](#-network--server-tools)
- [🧠 Advanced / Niche Tools](#-advanced--niche-tools)
- [📊 Progress Summary](#-progress-summary)
- [🧱 Project Structure](#-project-structure)
- [🔒 Backend Security Considerations](#-backend-security-considerations)

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────┐        ┌──────────────────────────────────┐
│         Vue 3 Frontend          │        │        NestJS Backend            │
│                                 │        │                                  │
│  • All UI rendering             │◄──────►│  • Third-party API proxying      │
│  • Pure in-browser transforms   │  HTTP  │  • Rate limiting & caching       │
│  • Composables per tool         │        │  • File processing (Sharp, etc.) │
│  • Pinia for global state       │        │  • Network/DNS/SSL queries       │
│  • Tool history & preferences   │        │  • Puppeteer-based tools         │
│                                 │        │  • Webhook receivers             │
└─────────────────────────────────┘        └──────────────────────────────────┘
```

**Rule of thumb used in this project:**

| Runs on Frontend               | Runs on Backend                                   |
| ------------------------------ | ------------------------------------------------- |
| Pure string/data transforms    | Anything needing a real server IP                 |
| Crypto via Web Crypto API      | Third-party API calls (avoid CORS & key exposure) |
| Color, CSS, regex logic        | File processing over ~2MB                         |
| UI state, preferences, history | Puppeteer, Sharp, network tools                   |
| JSON, YAML, CSV parsing        | Webhook endpoints, persistent URLs                |

---

## 🧰 Stack Decisions

| Layer                    | Technology                          | Why                                         |
| ------------------------ | ----------------------------------- | ------------------------------------------- |
| Frontend Framework       | Vue 3 (Composition API)             | Composables map perfectly to per-tool logic |
| Frontend State           | Pinia                               | Tool history, preferences, recent tools     |
| Frontend Styling         | Tailwind CSS                        | Consistent, fast utility styling            |
| Frontend HTTP            | Axios                               | Interceptors for global error handling      |
| Frontend Code Highlight  | Shiki                               | Best-in-class syntax highlighting           |
| Frontend Diff            | `diff` npm                          | Text/JSON diffing in browser                |
| Backend Framework        | NestJS                              | Modular structure maps to tool categories   |
| Backend Validation       | class-validator + class-transformer | DTO validation per tool endpoint            |
| Backend Caching          | NestJS CacheModule (Redis)          | Cache IP lookups, DNS, SSL results          |
| Backend Rate Limiting    | `@nestjs/throttler`                 | Per-route limits on expensive tools         |
| Backend File Processing  | Sharp                               | Image optimization, favicon generation      |
| Backend Headless Browser | Puppeteer                           | Screenshot tool, OG preview                 |
| Backend Networking       | Node `dns`, `net`, `tls`            | DNS lookup, SSL checker, port scanner       |
| Backend HTTP Proxy       | Axios                               | API Request Tester, CORS bypass             |

---

## Status Legend

| Badge            | Meaning                   |
| ---------------- | ------------------------- |
| `🟢 Done`        | Fully built and live      |
| `🟡 In Progress` | Currently being worked on |
| `🔴 Not Started` | Planned, not yet built    |
| `⏸️ On Hold`     | Deprioritized temporarily |

### Layer Tags

| Tag          | Meaning                                       |
| ------------ | --------------------------------------------- |
| `🖥️ FE Only` | Entirely in Vue — no backend call needed      |
| `⚙️ BE Only` | Backend endpoint only, minimal frontend UI    |
| `🔄 FE + BE` | Vue UI + NestJS API endpoint working together |

---

## 🔐 Security & Encoding Tools

**NestJS Module:** `SecurityModule`
**Vue Composables folder:** `composables/security/`

| #   | Tool                          | Layer      | Frontend (Vue)                                                                                                                                                                                        | Backend (NestJS)                                                                                                                                                        | Status         |
| --- | ----------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 1   | **Random Password Generator** | 🖥️ FE Only | `usePasswordGenerator()` composable. Config: length slider, symbol/number/upper/lower toggles. Entropy score calculated with `zxcvbn`. Copy-to-clipboard. Uses `crypto.getRandomValues()` in browser. | —                                                                                                                                                                       | 🔴 Not Started |
| 2   | **Password Strength Checker** | 🖥️ FE Only | `usePasswordStrength()` composable using `zxcvbn`. Displays score 0–4, crack time estimate, and specific weakness feedback. Input never leaves the browser.                                           | —                                                                                                                                                                       | 🔴 Not Started |
| 3   | **SHA-256 Hash Generator**    | 🖥️ FE Only | `useHash('SHA-256')` composable. Uses Web Crypto API `crypto.subtle.digest()`. Input textarea + hex output. Copy button. No server call.                                                              | —                                                                                                                                                                       | 🔴 Not Started |
| 4   | **SHA-512 Hash Generator**    | 🖥️ FE Only | Same as SHA-256 but `crypto.subtle.digest('SHA-512', ...)`. Reuses same component with algorithm prop.                                                                                                | —                                                                                                                                                                       | 🔴 Not Started |
| 5   | **MD5 Hash Generator**        | 🖥️ FE Only | `useHash('MD5')` composable using `blueimp-md5` npm package (Web Crypto does not support MD5). Shows legacy warning banner.                                                                           | —                                                                                                                                                                       | 🔴 Not Started |
| 6   | **bcrypt Hash Generator**     | 🔄 FE + BE | Vue: input for plaintext + cost factor slider (4–12). Sends POST request. Shows spinner during hashing. Displays result hash.                                                                         | `POST /security/bcrypt/hash` — Uses `bcrypt` npm package. Cost factor validated (max 14 to prevent timeout). Rate limited: 10 req/min. Returns `{ hash, timeTakenMs }`. | 🔴 Not Started |
| 7   | **bcrypt Verifier**           | 🔄 FE + BE | Vue: two inputs — plaintext + hash. POST to verify. Shows match or no-match result with icon.                                                                                                         | `POST /security/bcrypt/verify` — Compares plaintext against hash using `bcrypt.compare()`. Returns `{ match: boolean }`. Rate limited.                                  | 🔴 Not Started |
| 8   | **HMAC Generator**            | 🖥️ FE Only | `useHmac()` composable. Inputs: message, secret key, algorithm selector (SHA-256/SHA-512). Uses Web Crypto API `crypto.subtle.sign('HMAC', ...)`. Output in hex and Base64.                           | —                                                                                                                                                                       | 🔴 Not Started |
| 9   | **Base64 Encode**             | 🖥️ FE Only | `useBase64()` composable. Handles UTF-8 strings correctly using `TextEncoder`. Standard and URL-safe toggle. Live encoding as you type.                                                               | —                                                                                                                                                                       | 🔴 Not Started |
| 10  | **Base64 Decode**             | 🖥️ FE Only | Same composable, decode direction. Auto-detects URL-safe Base64. Surfaces padding errors clearly. Shows byte length of decoded output.                                                                | —                                                                                                                                                                       | 🔴 Not Started |
| 11  | **URL Encode**                | 🖥️ FE Only | `useUrlEncoding()` composable. Uses `encodeURIComponent()`. Toggle between encoding full URL vs. query param only. Highlights encoded characters.                                                     | —                                                                                                                                                                       | 🔴 Not Started |
| 12  | **URL Decode**                | 🖥️ FE Only | Same composable, decode direction. Handles `+` as space (form encoding) vs `%20`. Surfaces malformed sequences.                                                                                       | —                                                                                                                                                                       | 🔴 Not Started |
| 13  | **JWT Decoder**               | 🖥️ FE Only | `useJwt()` composable. Splits token by `.`, Base64-decodes header + payload, JSON-formats both. Displays `exp`, `iat`, `nbf` as human dates. Color-coded structure.                                   | —                                                                                                                                                                       | 🔴 Not Started |
| 14  | **JWT Expiration Checker**    | 🖥️ FE Only | Extension of JWT Decoder. Reads `exp` claim, computes time remaining or since expiry. Shows green/amber/red status. Displays local + UTC time.                                                        | —                                                                                                                                                                       | 🔴 Not Started |
| 15  | **JWT Verifier**              | 🔄 FE + BE | Vue: inputs for token + secret key + algorithm selector. Sends to backend. Displays verified payload or specific error (expired, bad signature, etc.)                                                 | `POST /security/jwt/verify` — Uses `jsonwebtoken` npm package. Validates signature, expiry, and claims. Returns `{ valid, payload, error }`. Never logs the secret.     | 🔴 Not Started |
| 16  | **UUID Generator**            | 🖥️ FE Only | `useUuid()` composable. Uses `crypto.randomUUID()` for v4. v1 via `uuid` npm. Bulk generation (1–100). Copy all button.                                                                               | —                                                                                                                                                                       | 🔴 Not Started |
| 17  | **ULID Generator**            | 🖥️ FE Only | `useUlid()` composable using `ulid` npm package. Shows timestamp component decoded. Bulk generation supported. Monotonic mode toggle.                                                                 | —                                                                                                                                                                       | 🔴 Not Started |

---

## 🧪 Data & Formatting Tools

**NestJS Module:** `FormatterModule`
**Vue Composables folder:** `composables/formatters/`

| #   | Tool                        | Layer      | Frontend (Vue)                                                                                                                                               | Backend (NestJS)                                                                                                                                                                                                       | Status         |
| --- | --------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 18  | **JSON Formatter**          | 🖥️ FE Only | `useJsonFormatter()` composable. Shiki-highlighted textarea. Live format on input. Indent 2/4 toggle. Sort keys option. Error shown inline with line number. | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 19  | **JSON Validator**          | 🖥️ FE Only | Same composable. Validates using `JSON.parse()`. If invalid, extracts error position and highlights the offending line. Shows pass/fail status badge.        | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 20  | **JSON Minifier**           | 🖥️ FE Only | `JSON.stringify(parsed)` with no spacing. Shows byte size before and after. Copy minified output.                                                            | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 21  | **JSON Diff**               | 🖥️ FE Only | `useJsonDiff()` composable using `deep-diff` npm. Side-by-side panels. Added keys in green, removed in red, changed in amber. Option to ignore key order.    | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 22  | **YAML ↔ JSON Converter**   | 🖥️ FE Only | `useYamlJson()` composable using `js-yaml`. Direction toggle. Validates both on conversion. Error messages surfaced from parser.                             | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 23  | **TOML ↔ JSON Converter**   | 🖥️ FE Only | `useTomlJson()` composable using `@iarna/toml`. Direction toggle. Handles TOML datetimes and arrays of tables.                                               | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 24  | **XML Formatter**           | 🖥️ FE Only | `useXmlFormatter()` using `xml-formatter` npm. Configurable indent. Namespace preservation. Error shown with line number.                                    | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 25  | **XML Validator**           | 🖥️ FE Only | Uses `DOMParser` Web API to check well-formedness. Reports parser errors with exact position. Note: not schema validation (XSD).                             | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 26  | **CSV ↔ JSON Converter**    | 🖥️ FE Only | `useCsvJson()` using `papaparse`. Handles quoted fields, custom delimiters, and edge cases. Direction toggle. Preview table rendered from parsed result.     | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 27  | **SQL Formatter**           | 🖥️ FE Only | `useSqlFormatter()` using `sql-formatter` npm. Dialect selector (MySQL, PostgreSQL, SQLite, MSSQL). Keyword case toggle (UPPER/lower).                       | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 28  | **SQL Minifier**            | 🖥️ FE Only | Strips comments and collapses whitespace from SQL using string processing. Preserves string literals. Shows size reduction.                                  | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 29  | **HTML Formatter**          | 🖥️ FE Only | `useHtmlFormatter()` using `prettier` (browser build). Configurable indent. Handles inline vs block element rules.                                           | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 30  | **HTML Minifier**           | 🔄 FE + BE | Vue: paste HTML, click minify, see result + size reduction.                                                                                                  | `POST /formatter/html/minify` — Uses `html-minifier-terser` server-side for better results. Options: collapse whitespace, remove comments, minify embedded CSS/JS. Returns `{ minified, originalSize, minifiedSize }`. | 🔴 Not Started |
| 31  | **CSS Formatter**           | 🖥️ FE Only | `useCssFormatter()` using `prettier` browser build. One property per line. Media query and nesting formatting.                                               | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 32  | **CSS Minifier**            | 🖥️ FE Only | Using `clean-css` browser build. Shows compression ratio and byte savings.                                                                                   | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 33  | **JS Formatter**            | 🖥️ FE Only | `useJsFormatter()` using `prettier` browser build. Config: semicolons, quote style, trailing comma, indent width.                                            | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 34  | **JS Minifier**             | 🔄 FE + BE | Vue: paste JS, send to backend (Terser WASM is too heavy for browser). Shows before/after size.                                                              | `POST /formatter/js/minify` — Uses `terser` npm. Returns `{ minified, originalSize, minifiedSize }`. Rate limited.                                                                                                     | 🔴 Not Started |
| 35  | **GraphQL Query Formatter** | 🖥️ FE Only | `useGraphqlFormatter()` using `prettier` with GraphQL plugin (browser build). Validates basic query structure.                                               | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 36  | **Regex Tester**            | 🖥️ FE Only | `useRegexTester()` composable. Pattern + flags input. Test string textarea with inline match highlighting. Groups panel shows captured groups. Live update.  | —                                                                                                                                                                                                                      | 🔴 Not Started |
| 37  | **ENV ↔ JSON Converter**    | 🖥️ FE Only | `useEnvJson()` composable. Custom parser for `.env` format (handles comments, quoted values, multiline). Bidirectional.                                      | —                                                                                                                                                                                                                      | 🔴 Not Started |

---

## 🧾 Text Utilities

**NestJS Module:** `TextModule`
**Vue Composables folder:** `composables/text/`

> All text tools in this category are frontend-only. They are pure string transformations with no server dependency.

| #   | Tool                              | Layer      | Frontend (Vue)                                                                                                                                                                                                      | Backend (NestJS) | Status         |
| --- | --------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- | -------------- |
| 38  | **Case Converter**                | 🖥️ FE Only | `useCaseConverter()` composable. Converts to: UPPERCASE, lowercase, camelCase, PascalCase, snake_case, kebab-case, SCREAMING_SNAKE_CASE, Title Case. All outputs shown simultaneously with individual copy buttons. | —                | 🔴 Not Started |
| 39  | **Slug Generator**                | 🖥️ FE Only | `useSlugGenerator()` using `slugify` npm. Custom separator option. Max length config. Handles Unicode to ASCII transliteration.                                                                                     | —                | 🔴 Not Started |
| 40  | **Text Diff Checker**             | 🖥️ FE Only | `useTextDiff()` using `diff` npm. Line-by-line and word-level modes. Unified and side-by-side view toggle. Shows added/removed line counts.                                                                         | —                | 🔴 Not Started |
| 41  | **Lorem Ipsum Generator**         | 🖥️ FE Only | `useLoremIpsum()` using `lorem-ipsum` npm. Generate by words / sentences / paragraphs. Count input. Copy all.                                                                                                       | —                | 🔴 Not Started |
| 42  | **Word / Character Counter**      | 🖥️ FE Only | `useTextStats()` composable. Live count: words, characters (with/without spaces), sentences, paragraphs, lines, reading time (avg 200wpm).                                                                          | —                | 🔴 Not Started |
| 43  | **Markdown Previewer**            | 🖥️ FE Only | `useMarkdown()` using `markdown-it` with GFM plugin. Split-pane: raw editor left, rendered HTML right. Supports tables, task lists, fenced code blocks with Shiki highlighting.                                     | —                | 🔴 Not Started |
| 44  | **Find & Replace**                | 🖥️ FE Only | `useFindReplace()` composable. Literal and regex mode. Match count. Replace all or step through one by one. Match highlighting in output. Flags: case-sensitive, multiline.                                         | —                | 🔴 Not Started |
| 45  | **Trim Whitespace**               | 🖥️ FE Only | `useTrimmer()` composable. Options: trim per-line leading/trailing, collapse multiple spaces, remove blank lines, normalize line endings (CRLF to LF).                                                              | —                | 🔴 Not Started |
| 46  | **Remove Duplicate Lines**        | 🖥️ FE Only | `useDeduplicate()` composable. Case-sensitive toggle. Option to sort after deduplication. Shows how many lines were removed.                                                                                        | —                | 🔴 Not Started |
| 47  | **HTML Entity Encoder / Decoder** | 🖥️ FE Only | `useHtmlEntities()` using `he` npm. Encodes `<`, `>`, `&`, `"`, `'` and all Unicode characters. Decode direction. Named vs numeric entity toggle.                                                                   | —                | 🔴 Not Started |

---

## 🌐 Web & Frontend Tools

**NestJS Module:** `WebToolsModule`
**Vue Composables folder:** `composables/web/`

| #   | Tool                               | Layer      | Frontend (Vue)                                                                                                                                                                       | Backend (NestJS)                                                                                                                                                    | Status         |
| --- | ---------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 48  | **HEX ↔ RGB ↔ HSL Converter**      | 🖥️ FE Only | `useColorConverter()` using `chroma-js`. Input any of HEX/RGB/HSL/OKLCH. All formats update simultaneously. Alpha channel support.                                                   | —                                                                                                                                                                   | 🔴 Not Started |
| 49  | **Color Picker**                   | 🖥️ FE Only | `useColorPicker()` composable. Canvas-based hue + saturation picker with lightness slider. Manual inputs for HEX, RGB, HSL. Copy per format.                                         | —                                                                                                                                                                   | 🔴 Not Started |
| 50  | **CSS Gradient Generator**         | 🖥️ FE Only | `useGradient()` composable. Linear and radial modes. Draggable color stops with angle control. Live canvas preview. Outputs `background` CSS rule.                                   | —                                                                                                                                                                   | 🔴 Not Started |
| 51  | **Box Shadow Generator**           | 🖥️ FE Only | `useBoxShadow()` composable. Sliders for X, Y, blur, spread. Color + opacity picker. Inset toggle. Multiple shadow layers with drag-to-reorder. Live preview on a demo element.      | —                                                                                                                                                                   | 🔴 Not Started |
| 52  | **CSS Border Radius Generator**    | 🖥️ FE Only | `useBorderRadius()`. Four corner inputs. Elliptical radius support (e.g., `40% 60% / 30% 70%`). Live preview. Outputs shorthand and longhand CSS.                                    | —                                                                                                                                                                   | 🔴 Not Started |
| 53  | **CSS Clip-Path Generator**        | 🖥️ FE Only | `useClipPath()`. Interactive SVG canvas with draggable points for polygon shapes. Preset shapes: triangle, rhombus, pentagon, hexagon. Live preview with a sample image.             | —                                                                                                                                                                   | 🔴 Not Started |
| 54  | **Flexbox Playground**             | 🖥️ FE Only | `useFlexbox()`. All container props: `flex-direction`, `justify-content`, `align-items`, `flex-wrap`, `gap`. Per-item props on click. Live preview with dummy boxes. Copy final CSS. | —                                                                                                                                                                   | 🔴 Not Started |
| 55  | **Grid Layout Playground**         | 🖥️ FE Only | `useGrid()`. `grid-template-columns/rows` input with visual preview. Named areas editor. `gap`, `justify-items`, `align-items` controls. Copy CSS output.                            | —                                                                                                                                                                   | 🔴 Not Started |
| 56  | **HTML → JSX Converter**           | 🖥️ FE Only | `useHtmlToJsx()` using `html-to-jsx` npm. Handles: `class→className`, `for→htmlFor`, style strings to objects, self-closing tags, event handler casing. Side-by-side output.         | —                                                                                                                                                                   | 🔴 Not Started |
| 57  | **Accessibility Contrast Checker** | 🖥️ FE Only | `useContrastChecker()` using `chroma-js`. Input foreground + background color. Shows contrast ratio. WCAG AA / AAA pass-fail for normal and large text.                              | —                                                                                                                                                                   | 🔴 Not Started |
| 58  | **Color Contrast Ratio Tool**      | 🖥️ FE Only | Extended contrast tool with live slider adjustment for both colors. Shows ratio updating in real time. Useful for iterating toward WCAG targets without manual re-entry.             | —                                                                                                                                                                   | 🔴 Not Started |
| 59  | **Meta Tag Generator**             | 🖥️ FE Only | `useMetaTags()`. Fields: title, description, canonical URL, OG image. Generates: standard SEO tags, Open Graph, Twitter Card. Live HTML preview panel. Copy all tags.                | —                                                                                                                                                                   | 🔴 Not Started |
| 60  | **Image to Base64**                | 🔄 FE + BE | Vue: drag-and-drop upload. For files under 2MB, converts in browser via FileReader API. For larger files, sends to backend. Displays data URI + preview.                             | `POST /web-tools/image/to-base64` — Handles large files. Uses Sharp to validate image before encoding. Returns `{ dataUri, mimeType, sizeKb }`.                     | 🔴 Not Started |
| 61  | **Base64 to Image**                | 🖥️ FE Only | `useBase64ToImage()`. Paste data URI, renders preview image. Shows dimensions, file type, size. Download button saves decoded file.                                                  | —                                                                                                                                                                   | 🔴 Not Started |
| 62  | **Favicon Generator**              | 🔄 FE + BE | Vue: drag-and-drop image upload. Preview generated sizes. Download ZIP of all sizes + HTML snippet.                                                                                  | `POST /web-tools/favicon/generate` — Uses Sharp to resize to 16x16, 32x32, 48x48, 180x180 (Apple touch). Packages in ZIP using `archiver`. Returns ZIP file stream. | 🔴 Not Started |
| 63  | **OG Image / URL Preview**         | 🔄 FE + BE | Vue: input a URL. Shows rendered Open Graph card with title, description, image.                                                                                                     | `GET /web-tools/og-preview?url=` — Fetches the URL server-side, parses meta og tags. Returns `{ title, description, image, url }`. Cached per URL (1hr TTL).        | 🔴 Not Started |

---

## ⚙️ Code Utilities

**NestJS Module:** `CodeUtilsModule`
**Vue Composables folder:** `composables/code/`

| #   | Tool                              | Layer      | Frontend (Vue)                                                                                                                                                                                   | Backend (NestJS) | Status         |
| --- | --------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- | -------------- |
| 64  | **JSON → TypeScript Interface**   | 🖥️ FE Only | `useJsonToTs()` using `json-to-ts` npm. Handles nested objects, arrays, nullable fields. Optional fields detection (when value is null/undefined in sample). Outputs formatted TS.               | —                | 🔴 Not Started |
| 65  | **JSON → Go Struct**              | 🖥️ FE Only | `useJsonToGo()` — custom composable. Converts keys to PascalCase, infers Go types, adds `json:""` struct tags. Handles nested structs recursively. Pointer type option for nullable.             | —                | 🔴 Not Started |
| 66  | **JSON Schema Generator**         | 🖥️ FE Only | `useJsonSchema()` using `generate-schema` npm. From a sample JSON object, infers types, required fields, and nested structure. Outputs JSON Schema draft-07.                                     | —                | 🔴 Not Started |
| 67  | **URL Query Parser**              | 🖥️ FE Only | `useUrlParser()` using the URL Web API. Breaks URL into scheme, host, path, port, hash, and a key-value table of all query params. Handles encoded values. Edit params and see URL rebuild live. | —                | 🔴 Not Started |
| 68  | **Regex Generator**               | 🖥️ FE Only | `useRegexBuilder()`. Visual builder: character classes, quantifiers, anchors, groups selectable from UI. Builds pattern live. Tests against sample input. Outputs pattern + flags.               | —                | 🔴 Not Started |
| 69  | **Regex to Human Explanation**    | 🖥️ FE Only | `useRegexExplain()` using `regex-parser` + custom explanation engine. Breaks each token into a plain-English description. Tree-view of regex structure.                                          | —                | 🔴 Not Started |
| 70  | **Escape / Unescape String**      | 🖥️ FE Only | `useEscape()`. Target format selector: JSON string, JavaScript, HTML, SQL string, Shell/Bash. Escape and unescape directions. Shows escaped characters highlighted.                              | —                | 🔴 Not Started |
| 71  | **HTTP Request → cURL Generator** | 🖥️ FE Only | `useCurlGenerator()`. Inputs: method, URL, headers (key-value pairs), body. Generates equivalent `curl` command. Options: verbose flag, follow redirects, insecure flag. Copy output.            | —                | 🔴 Not Started |
| 72  | **Markdown Table Generator**      | 🖥️ FE Only | `useMarkdownTable()`. Grid editor: add/remove rows and columns. Per-column alignment (left/center/right). Live Markdown preview. Copy raw Markdown output.                                       | —                | 🔴 Not Started |

---

## 🔢 Dev Productivity Tools

**NestJS Module:** `ProductivityModule`
**Vue Composables folder:** `composables/productivity/`

| #   | Tool                         | Layer      | Frontend (Vue)                                                                                                                                                              | Backend (NestJS)                                                                                                                                                          | Status         |
| --- | ---------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 73  | **Timestamp Converter**      | 🖥️ FE Only | `useTimestamp()`. Unix seconds/milliseconds auto-detection. Converts to: ISO 8601, RFC 2822, local time, UTC. Reverse: pick date/time, get Unix. Timezone selector.         | —                                                                                                                                                                         | 🔴 Not Started |
| 74  | **Cron Expression Parser**   | 🖥️ FE Only | `useCronParser()` using `cronstrue` npm. Parses 5 and 6-field cron. Plain-English explanation. Shows next 10 run times using `cron-parser` npm. Timezone-aware.             | —                                                                                                                                                                         | 🔴 Not Started |
| 75  | **Cron Next-Run Calculator** | 🖥️ FE Only | Extension of Cron Parser. Configurable N (1–50 next runs). Custom timezone selector. Export list as plain text.                                                             | —                                                                                                                                                                         | 🔴 Not Started |
| 76  | **HTTP Status Code Lookup**  | 🖥️ FE Only | `useHttpStatus()`. Static dataset of all 1xx–5xx codes. Searchable by code or keyword. Each entry: name, description, use cases, whether it is cacheable.                   | —                                                                                                                                                                         | 🔴 Not Started |
| 77  | **QR Code Generator**        | 🖥️ FE Only | `useQrCode()` using `qrcode` npm. Input: text or URL. Error correction level (L/M/Q/H). Size config. Download as PNG or SVG.                                                | —                                                                                                                                                                         | 🔴 Not Started |
| 78  | **Base Conversion Tool**     | 🖥️ FE Only | `useBaseConverter()`. Input in any base (binary, octal, decimal, hex). All four representations update simultaneously. Signed integer option. Handles 64-bit using BigInt.  | —                                                                                                                                                                         | 🔴 Not Started |
| 79  | **File Size Converter**      | 🖥️ FE Only | `useFileSizeConverter()`. Converts between B, KB, MB, GB, TB, PB. SI (decimal) vs IEC (binary) toggle. All units shown simultaneously.                                      | —                                                                                                                                                                         | 🔴 Not Started |
| 80  | **Random Number Generator**  | 🖥️ FE Only | `useRandomNumber()` using `crypto.getRandomValues()` for true randomness. Min/max range. Integer or float. Bulk generation (up to 1000). Optional seed for reproducibility. | —                                                                                                                                                                         | 🔴 Not Started |
| 81  | **Random String Generator**  | 🖥️ FE Only | `useRandomString()`. Length config. Character set toggles: lowercase, uppercase, digits, symbols, custom charset input. Bulk generation. Copy all.                          | —                                                                                                                                                                         | 🔴 Not Started |
| 82  | **User-Agent Parser**        | 🖥️ FE Only | `useUserAgent()` using `ua-parser-js`. Auto-fills with visitor's own UA. Manual input field. Outputs: browser name/version, OS name/version, device type/vendor, engine.    | —                                                                                                                                                                         | 🔴 Not Started |
| 83  | **IP Info Lookup**           | 🔄 FE + BE | Vue: input field (pre-filled with "My IP"). Displays: country, region, city, ISP, ASN, timezone.                                                                            | `GET /productivity/ip-info?ip=` — Proxies to ip-api.com. Caches results (1hr TTL per IP). Handles `my` alias to resolve the caller's own IP. Returns structured geo data. | 🔴 Not Started |
| 84  | **Diff Between Two Files**   | 🖥️ FE Only | `useFileDiff()`. Upload two text files or paste content. Line-by-line diff using `diff` npm. Unified and side-by-side views. Shows changed line count.                      | —                                                                                                                                                                         | 🔴 Not Started |

---

## 🌍 Network & Server Tools

> New category — tools that only make sense with a real backend. These are the tools that justify the NestJS architecture most clearly.

**NestJS Module:** `NetworkModule`
**Vue Composables folder:** `composables/network/`

| #   | Tool                        | Layer      | Frontend (Vue)                                                                                                                                                         | Backend (NestJS)                                                                                                                                                                                                               | Status         |
| --- | --------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| 85  | **DNS Lookup**              | 🔄 FE + BE | Vue: domain input, record type selector (A, AAAA, MX, TXT, CNAME, NS, SOA, PTR). Results displayed in a clean table.                                                   | `GET /network/dns?domain=&type=` — Uses Node `dns.resolve()`. Returns typed records. Rate limited. No caching (DNS TTL handled by resolver).                                                                                   | 🔴 Not Started |
| 86  | **SSL Certificate Checker** | 🔄 FE + BE | Vue: domain input. Displays: cert issuer, subject, SANs, valid from/to, days until expiry, chain info. Color-coded expiry status (green/amber/red).                    | `GET /network/ssl?domain=` — Uses Node `tls.connect()` to fetch cert. Parses with `node-forge`. Returns full cert details. Cached 1hr. Rate limited.                                                                           | 🔴 Not Started |
| 87  | **WHOIS Lookup**            | 🔄 FE + BE | Vue: domain or IP input. Displays parsed WHOIS fields: registrar, registered date, expiry, nameservers, status. Raw WHOIS tab available.                               | `GET /network/whois?query=` — Uses `whois` npm package. Parses raw WHOIS response into structured fields. Cached 6hr per domain. Rate limited.                                                                                 | 🔴 Not Started |
| 88  | **HTTP Headers Checker**    | 🔄 FE + BE | Vue: URL input. Displays response headers in a table. Highlights security-relevant headers (HSTS, CSP, X-Frame-Options) with pass/fail indicator.                      | `GET /network/headers?url=` — Makes HEAD request server-side (avoids CORS). Returns `{ statusCode, headers, redirectChain }`. Rate limited: 20 req/min.                                                                        | 🔴 Not Started |
| 89  | **Website Screenshot**      | 🔄 FE + BE | Vue: URL input. Shows generated screenshot in-browser. Download PNG button.                                                                                            | `POST /network/screenshot` — Uses Puppeteer. Navigates to URL, takes full-page screenshot, returns PNG buffer. Rate limited: 5 req/min. Cached per URL (15min TTL).                                                            | 🔴 Not Started |
| 90  | **Broken Link Checker**     | 🔄 FE + BE | Vue: URL input. Results table showing each link found, its status code, and pass/fail. Progress indicator during scan.                                                 | `POST /network/broken-links` — Uses Puppeteer to extract all anchor links, then HEAD-requests each. Returns `{ url, status, ok }[]`. Rate limited: 2 req/min. Max 100 links per run.                                           | 🔴 Not Started |
| 91  | **Port Scanner**            | 🔄 FE + BE | Vue: host + port range input (max 100 ports). Results table: port, status (open/closed). Warning banner: for educational use or own servers only.                      | `POST /network/port-scan` — Uses Node `net.createConnection()`. Timeout per port: 2s. Rejects private/reserved IP ranges. Rate limited: 2 req/min. All scans logged.                                                           | 🔴 Not Started |
| 92  | **API Request Tester**      | 🔄 FE + BE | Vue: method, URL, headers key-value editor, body editor (JSON/form/raw). Response panel: status, headers, formatted body, timing.                                      | `POST /network/request` — Proxies request server-side to bypass CORS. Supports all methods. Strips dangerous internal hostnames (SSRF protection). Returns `{ status, headers, body, durationMs }`. Rate limited: 30 req/min.  | 🔴 Not Started |
| 93  | **Webhook Tester**          | 🔄 FE + BE | Vue: displays a unique endpoint URL. Real-time log of received requests (method, headers, body) via Server-Sent Events. Payload inspector panel. Clear history button. | `POST /network/webhook/:id` — Generates unique endpoint IDs (UUID). Receives any HTTP method. Stores last 20 payloads in Redis per endpoint. Streams new payloads to frontend via SSE. Endpoints expire after 24hr inactivity. | 🔴 Not Started |
| 94  | **Email Validator (Deep)**  | 🔄 FE + BE | Vue: email input. Shows results per check: format valid, domain exists, MX records found, disposable domain check. Green/red per check.                                | `GET /network/email-validate?email=` — Format check via regex, DNS MX lookup, checks against disposable email blocklist. Returns `{ format, hasMx, isDisposable, overall }`. Cached per domain (1hr).                          | 🔴 Not Started |
| 95  | **CORS Tester**             | 🔄 FE + BE | Vue: origin + target URL inputs. Method + headers to test. Shows exactly which CORS headers were returned and whether the request would be allowed.                    | `POST /network/cors-test` — Makes OPTIONS preflight + actual request from the server. Returns exact CORS headers received. Useful because the browser hides these on a real CORS failure.                                      | 🔴 Not Started |

---

## 🧠 Advanced / Niche Tools

**NestJS Module:** `AdvancedModule`
**Vue Composables folder:** `composables/advanced/`

| #   | Tool                     | Layer      | Frontend (Vue)                                                                                                                                                                                 | Backend (NestJS)                                                                                                                                                                                                                             | Status         |
| --- | ------------------------ | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| 96  | **Git Command Helper**   | 🖥️ FE Only | `useGitHelper()`. Bidirectional: type a Git command to get an explanation, or describe an action to get the right command. Powered by a static curated dataset of 100+ commands with examples. | —                                                                                                                                                                                                                                            | 🔴 Not Started |
| 97  | **Dockerfile Validator** | 🔄 FE + BE | Vue: paste Dockerfile content. Results list of warnings and errors with line numbers. Severity badges (error/warning/info).                                                                    | `POST /advanced/dockerfile/validate` — Uses `dockerfile-utils` npm. Returns structured diagnostics `{ line, severity, message, rule }[]`.                                                                                                    | 🔴 Not Started |
| 98  | **HTML Diff Checker**    | 🖥️ FE Only | `useHtmlDiff()` using `htmldiff-js` npm. Tag-aware diffing (not just text diff). Shows structural changes: added/removed tags, attribute changes, text changes.                                | —                                                                                                                                                                                                                                            | 🔴 Not Started |
| 99  | **SVG Editor**           | 🖥️ FE Only | `useSvgEditor()`. Paste SVG markup, get rendered preview. Edit path `d` attributes, fill/stroke values, viewBox. SVGO-based cleanup button. Copy cleaned SVG.                                  | —                                                                                                                                                                                                                                            | 🔴 Not Started |
| 100 | **NPM Package Info**     | 🔄 FE + BE | Vue: package name search. Shows: latest version, description, weekly downloads, license, size (bundled/minified/gzip), dependencies count, links to npm and GitHub.                            | `GET /advanced/npm/:package` — Queries npm registry API + bundlephobia API for size data. Caches 30min per package. Returns merged structured response.                                                                                      | 🔴 Not Started |
| 101 | **Image Optimizer**      | 🔄 FE + BE | Vue: drag-and-drop image upload (JPG, PNG, WebP, AVIF). Shows original vs optimized size. Quality slider. Format conversion option. Download optimized image.                                  | `POST /advanced/image/optimize` — Uses Sharp. Accepts JPEG/PNG/WebP. Compresses with configurable quality. Converts format if requested. Returns optimized binary + `{ originalSize, optimizedSize, format }`. Rate limited. Max 10MB input. | 🔴 Not Started |
| 102 | **HTML to PDF**          | 🔄 FE + BE | Vue: HTML editor or URL input. Paper size, margin, and orientation options. Preview thumbnail. Download PDF button.                                                                            | `POST /advanced/html-to-pdf` — Uses Puppeteer to render HTML and export as PDF. Configurable page size and margins. Returns PDF buffer. Rate limited: 5 req/min.                                                                             | 🔴 Not Started |

---

## 📊 Progress Summary

| Category               | Total Tools | 🟢 Done | 🟡 In Progress | 🔴 Not Started | 🖥️ FE Only | 🔄 FE + BE |
| ---------------------- | ----------- | ------- | -------------- | -------------- | ---------- | ---------- |
| 🔐 Security & Encoding | 17          | 0       | 0              | 17             | 14         | 3          |
| 🧪 Data & Formatting   | 20          | 0       | 0              | 20             | 17         | 3          |
| 🧾 Text Utilities      | 10          | 0       | 0              | 10             | 10         | 0          |
| 🌐 Web & Frontend      | 16          | 0       | 0              | 16             | 13         | 3          |
| ⚙️ Code Utilities      | 9           | 0       | 0              | 9              | 9          | 0          |
| 🔢 Dev Productivity    | 12          | 0       | 0              | 12             | 11         | 1          |
| 🌍 Network & Server    | 11          | 0       | 0              | 11             | 0          | 11         |
| 🧠 Advanced / Niche    | 7           | 0       | 0              | 7              | 2          | 5          |
| **Total**              | **102**     | **0**   | **0**          | **102**        | **76**     | **26**     |

---

## 🧱 Project Structure

```
devtools-hub/
│
├── frontend/                              # Vue 3 Application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── index.vue                 # Tool directory (searchable/filterable)
│   │   │   └── tools/
│   │   │       ├── json-formatter.vue
│   │   │       ├── base64-encode.vue
│   │   │       └── ...                   # One page per tool
│   │   ├── composables/
│   │   │   ├── security/
│   │   │   │   ├── usePasswordGenerator.ts
│   │   │   │   ├── useHash.ts
│   │   │   │   ├── useBase64.ts
│   │   │   │   └── ...
│   │   │   ├── formatters/
│   │   │   ├── text/
│   │   │   ├── web/
│   │   │   ├── network/
│   │   │   ├── productivity/
│   │   │   └── advanced/
│   │   ├── components/
│   │   │   ├── ToolShell.vue             # Shared wrapper: title, description, copy btn
│   │   │   ├── CodeEditor.vue            # Shiki-highlighted textarea
│   │   │   ├── SplitPane.vue             # Input/output side-by-side layout
│   │   │   ├── CopyButton.vue
│   │   │   ├── StatusBadge.vue
│   │   │   └── ui/                       # Buttons, inputs, toggles, sliders
│   │   ├── stores/
│   │   │   ├── history.ts                # Pinia: recently used tools
│   │   │   ├── preferences.ts            # Pinia: theme, defaults per tool
│   │   │   └── clipboard.ts              # Pinia: last copied value
│   │   ├── services/
│   │   │   └── api.ts                    # Axios instance with base URL + interceptors
│   │   └── router/
│   │       └── index.ts
│   └── package.json
│
├── backend/                               # NestJS Application
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   └── modules/
│   │       ├── security/
│   │       │   ├── security.module.ts
│   │       │   ├── security.controller.ts
│   │       │   ├── security.service.ts
│   │       │   └── dto/
│   │       │       ├── bcrypt-hash.dto.ts
│   │       │       └── jwt-verify.dto.ts
│   │       ├── formatter/
│   │       │   ├── formatter.module.ts
│   │       │   ├── formatter.controller.ts
│   │       │   └── formatter.service.ts
│   │       ├── web-tools/
│   │       ├── productivity/
│   │       ├── network/
│   │       │   ├── network.module.ts
│   │       │   ├── network.controller.ts
│   │       │   ├── network.service.ts
│   │       │   └── dto/
│   │       │       ├── dns-lookup.dto.ts
│   │       │       ├── port-scan.dto.ts
│   │       │       └── api-request.dto.ts
│   │       └── advanced/
│   ├── common/
│   │   ├── guards/
│   │   │   └── rate-limit.guard.ts
│   │   ├── interceptors/
│   │   │   └── cache.interceptor.ts
│   │   └── filters/
│   │       └── http-exception.filter.ts
│   └── package.json
│
└── README.md
```

---

## 🔒 Backend Security Considerations

| Concern                     | Mitigation                                                                                           |
| --------------------------- | ---------------------------------------------------------------------------------------------------- |
| SSRF via API Request Tester | Blocklist private IP ranges: 10.x, 172.16.x, 192.168.x, 127.x, localhost                             |
| Port Scanner abuse          | Log all scans, rate limit to 2 req/min, reject private/reserved IP ranges                            |
| Puppeteer sandbox           | Run with restricted networking, no access to internal services                                       |
| Resource exhaustion         | Max file size 10MB on uploads; 10s timeout on all external HTTP requests                             |
| Secrets in JWT Verifier     | Never log the secret key, clear from memory after use                                                |
| Webhook endpoint spam       | Expire endpoints after 24hr inactivity, max 20 stored payloads per endpoint                          |
| bcrypt DoS                  | Cap cost factor at 14, rate limit to 10 req/min per IP                                               |
| Data privacy                | No tool input is ever persisted to a database. Redis cache stores results only, never raw user input |

---

## 🤝 Contributing

1. Pick any tool marked `🔴 Not Started` from the tables above
2. Check the **Layer** column — `🖥️ FE Only` or `🔄 FE + BE`
3. **Frontend:** Create `src/pages/tools/<tool-slug>.vue` + `src/composables/<category>/use<ToolName>.ts`
4. **Backend (if needed):** Add DTO, service method, and controller route in the relevant NestJS module
5. Update the tool status in this README to `🟡 In Progress`, then `🟢 Done` when complete
6. Update the **Progress Summary** table counts
7. Open a PR with the tool name in the title

---

_Last updated: April 2026_

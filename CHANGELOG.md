# Changelog

## 0.2.8 (`v0.2`)

Maintenance release for the 0.2 series. `aiotraq` continues to support Python 3.8 and later. `aiotraq-bot` and `aiotraq-message` continue to support Python 3.10 and later.

### 📖 Documentation

- Update the documentation build dependencies, including Babel, cross-spawn 7.1.2, css-what 8.1.0, and websocket-driver 0.8.3. Add integration tests for CSS selector matching in Cheerio and WebSocket upgrade detection in SockJS. [#149](https://github.com/toshi-pono/aiotraq/pull/149) · [#152](https://github.com/toshi-pono/aiotraq/pull/152)

### Other Changes 🛠

- Refresh the Poetry lockfiles used for development and validation. Updates include idna 3.22, OpenTelemetry API 1.46.2, PyYAML 6.0.5, uvloop 0.24.0, and the python-dateutil type stubs. The published packages retain their existing dependency ranges. [#145](https://github.com/toshi-pono/aiotraq/pull/145) · [#151](https://github.com/toshi-pono/aiotraq/pull/151)

For known issues with AnyIO on Python 3.8 and 3.9 and Pillow on Python 3.10, see the [security notes for the 0.2 series](https://github.com/toshi-pono/aiotraq/blob/0.2.8/SECURITY.md).

[**Full Changelog**](https://github.com/toshi-pono/aiotraq/compare/0.2.7...0.2.8)

## 0.2.7 (`v0.2`)

Maintenance release for the 0.2 series. `aiotraq` supports Python 3.8 and later. `aiotraq-bot` and `aiotraq-message` support Python 3.10 and later.

### 📖 Documentation

- Update the documentation build dependencies, including webpack 5.113.0, the Algolia clients, and Babel transform plugins. [#124](https://github.com/toshi-pono/aiotraq/pull/124) · [#125](https://github.com/toshi-pono/aiotraq/pull/125) · [#126](https://github.com/toshi-pono/aiotraq/pull/126) · [#127](https://github.com/toshi-pono/aiotraq/pull/127) · [#128](https://github.com/toshi-pono/aiotraq/pull/128)

### Other Changes 🛠

- Refresh the Poetry lockfiles used for development and validation. Updates include certifi 2026.11.20, Pydantic 2.14.4, PyYAML 6.0.4, and exceptiongroup 1.3.2. The Bot and Message lockfiles resolve FastAPI to 0.162.5 and Starlette to 1.7.0. [#130](https://github.com/toshi-pono/aiotraq/pull/130)
- Update GitHub Actions used for checkout, build artifacts, and documentation validation and deployment. [#114](https://github.com/toshi-pono/aiotraq/pull/114)

For known AnyIO and Pillow issues on older Python versions, see the security notes for the 0.2 series. [SECURITY.md](https://github.com/toshi-pono/aiotraq/blob/0.2.7/SECURITY.md)

[**Full Changelog**](https://github.com/toshi-pono/aiotraq/compare/0.2.6...0.2.7)

## 0.2.6 — 2026-11-17 (`v0.2`)

- Preserve API Python 3.8+ and Bot / Message Python 3.10+.
- Correct the attrs minimum to 22.2.0 for the client constructor aliases.
- Backport compatible dependency security fixes. Select newer repaired
  dependencies on newer Python using environment markers.
- Document remaining AnyIO vulnerabilities on Python 3.8/3.9 and Pillow
  vulnerabilities on Python 3.10 with narrowly scoped, expiring audit exceptions.
- Backport distribution validation, runtime tests, CI and documentation fixes.
- Disable API regeneration on the maintenance branch; generate on main and
  backport reviewed Python-compatible code.

This is a partial security update for legacy environments. Prefer the 0.3 line
for deployments able to use Python 3.11+.

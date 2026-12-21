# Changelog

## 0.3.2

`aiotraq-message` now accepts HTTPX 0.29. The minimum supported version remains 0.27.2. [#150](https://github.com/toshi-pono/aiotraq/pull/150)

### 📖 Documentation

- Address security advisories in the documentation build by upgrading cross-spawn to 7.1.2, css-what to 8.1.0, websocket-driver to 0.8.3, and Terser to 5.51.4. Add integration tests for CSS selector matching in Cheerio and WebSocket upgrade detection in SockJS. [#140](https://github.com/toshi-pono/aiotraq/pull/140) · [#153](https://github.com/toshi-pono/aiotraq/pull/153)

### Other Changes 🛠

- Refresh the Poetry lockfiles used for development and validation. Updates include FastAPI 0.168.3, Uvicorn 0.58.0, pandas 3.1.2, idna 3.22, and PyYAML 6.0.5. [#150](https://github.com/toshi-pono/aiotraq/pull/150)
- Upgrade mypy to 2.5.0 and Ruff to 0.17.8, and update the python-dateutil type stubs. [#142](https://github.com/toshi-pono/aiotraq/pull/142) · [#143](https://github.com/toshi-pono/aiotraq/pull/143) · [#150](https://github.com/toshi-pono/aiotraq/pull/150)

[**Full Changelog**](https://github.com/toshi-pono/aiotraq/compare/0.3.1...0.3.2)

## 0.3.1

### 📖 Documentation

- Upgrade the documentation to TypeScript 7.0.2 and update Docusaurus's `@site/*` path alias. [#113](https://github.com/toshi-pono/aiotraq/pull/113) · [#121](https://github.com/toshi-pono/aiotraq/pull/121)

### Other Changes 🛠

- Allow HTTPX 0.28 and 0.29 and python-dateutil 4 in `aiotraq`. [#121](https://github.com/toshi-pono/aiotraq/pull/121) · [#129](https://github.com/toshi-pono/aiotraq/pull/129)
- Allow HTTPX 0.28 and tabulate 0.10 in `aiotraq-message`. Update locked versions of Pydantic, FastAPI, certifi, and PyYAML. [#121](https://github.com/toshi-pono/aiotraq/pull/121) · [#129](https://github.com/toshi-pono/aiotraq/pull/129)
- Upgrade openapi-python-client to 0.30.0, mypy to 2.4.1, and Ruff to 0.17.6. Update type annotations and imports in Bot and Message and refresh GitHub Actions dependencies. [#112](https://github.com/toshi-pono/aiotraq/pull/112) · [#121](https://github.com/toshi-pono/aiotraq/pull/121) · [#129](https://github.com/toshi-pono/aiotraq/pull/129)

[**Full Changelog**](https://github.com/toshi-pono/aiotraq/compare/0.3.0...0.3.1)

## 0.3.0 — 2026-11-17

- Require Python 3.11+ for API, Bot and Message packages.
- Enforce repaired dependency minimums in distribution metadata, including
  Pillow 13, AnyIO, certifi, idna, Starlette and python-dotenv. Update all locks.
- Support current NumPy / pandas versions and verify image and dataframe helpers.
- Upgrade the API generator to the patched 0.29.1 release. Use its escaped code
  templates instead of old copied templates; preserve the shipped generated
  client and manually maintained webhook endpoint in this release.
- Include MIT licenses and typing markers in each wheel and source distribution.
- Add clean-wheel runtime tests, dependency audits, weekly maintenance updates
  and a preparation-only default for release workflows.
- Update the documentation toolchain and verify its transitive dependency
  overrides with integration tests.

Migration: use Python 3.11+, upgrade the packages and re-resolve application
dependencies. Applications requiring Python 3.8–3.10 should use the compatible
0.2 line and read its residual-risk report. See [SECURITY.md](SECURITY.md).

## 0.2.6 — 2026-11-17 (`v0.2`)

- Preserve API Python 3.8+ and Bot / Message Python 3.10+.
- Backport compatible dependency security fixes. Select newer repaired
  dependencies on newer Python using environment markers.
- Document remaining AnyIO vulnerabilities on Python 3.8/3.9 and Pillow
  vulnerabilities on Python 3.10 with narrowly scoped, expiring audit exceptions.
- Backport distribution validation, runtime tests, CI and documentation fixes.
- Disable API regeneration on the maintenance branch; generate on main and
  backport reviewed Python-compatible code.

This is a partial security update for legacy environments. Prefer the 0.3 line
for deployments able to use Python 3.11+.

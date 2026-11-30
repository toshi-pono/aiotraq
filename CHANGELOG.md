# Changelog

## 0.2.7 (`v0.2`)

- 0.2 系列のメンテナンスリリースです。`aiotraq` は Python 3.8 以上、`aiotraq-bot` と `aiotraq-message` は Python 3.10 以上に対応します。

### 📖 Documentation

- webpack 5.113.0、Algolia クライアント群、Babel の変換プラグインなど、ドキュメントのビルド依存関係を更新しました。 [#124](https://github.com/toshi-pono/aiotraq/pull/124) · [#125](https://github.com/toshi-pono/aiotraq/pull/125) · [#126](https://github.com/toshi-pono/aiotraq/pull/126) · [#127](https://github.com/toshi-pono/aiotraq/pull/127) · [#128](https://github.com/toshi-pono/aiotraq/pull/128)

### Other Changes 🛠

- Poetry のロックを更新しました。主な更新は certifi 2026.11.20、Pydantic 2.14.4、PyYAML 6.0.4、exceptiongroup 1.3.2 です。Bot と Message の個別ロックでは FastAPI 0.162.5 と Starlette 1.7.0 に解決されます。この更新は開発・検証用のロックファイルに適用されます。 [#130](https://github.com/toshi-pono/aiotraq/pull/130)
- GitHub Actions のチェックアウト、ビルド成果物、ドキュメント検証・公開に使う依存アクションを更新しました。 [#114](https://github.com/toshi-pono/aiotraq/pull/114)

旧 Python 環境で残る AnyIO と Pillow の既知の問題は、0.2 系列のセキュリティ情報を参照してください。 [SECURITY.md](https://github.com/toshi-pono/aiotraq/blob/0.2.7/SECURITY.md)

[**Full Changelog**](https://github.com/toshi-pono/aiotraq/compare/0.2.6...0.2.7)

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

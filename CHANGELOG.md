# Changelog

## [0.3.4](https://github.com/slnc/ifchange/compare/v0.3.3...v0.3.4) (2027-01-01)


### Bug Fixes

* check diffs and files that are not UTF-8 ([#72](https://github.com/slnc/ifchange/issues/72)) ([c246b13](https://github.com/slnc/ifchange/commit/c246b13e803763d1cf0cbbdc1ba74e34ac7350d5))
* confine reads to regular files in the repo ([#71](https://github.com/slnc/ifchange/issues/71)) ([a0612da](https://github.com/slnc/ifchange/commit/a0612da03ba690748b5f550b4a320d730a191b00))
* count changed binary files as changed targets ([#79](https://github.com/slnc/ifchange/issues/79)) ([2dc9451](https://github.com/slnc/ifchange/commit/2dc945109e8eefb84631f4793e6695bb0c3d1b84))
* find changed targets behind symbolic links ([#83](https://github.com/slnc/ifchange/issues/83)) ([f402783](https://github.com/slnc/ifchange/commit/f4027838ae1015ee7fce5c86c1a2bde80b0983e8))
* require Rust 1.88, which the dependencies need ([#80](https://github.com/slnc/ifchange/issues/80)) ([4133458](https://github.com/slnc/ifchange/commit/413345812d128dd8cfa8e3dccca3d78754325129))


### Performance

* make lint label checks linear ([#75](https://github.com/slnc/ifchange/issues/75)) ([b0b6107](https://github.com/slnc/ifchange/commit/b0b6107e640d44428adbab503ac39632453d0bbf))
* parse each scan target once ([#74](https://github.com/slnc/ifchange/issues/74)) ([2ec0b9b](https://github.com/slnc/ifchange/commit/2ec0b9b039cb0d1146b0a9f92b88b6bdc030b9ce))
* walk directories in parallel ([#76](https://github.com/slnc/ifchange/issues/76)) ([bee6f77](https://github.com/slnc/ifchange/commit/bee6f77c0ca0cc9751a2868e8ac194e6ea04ee6e))

## [0.3.3](https://github.com/slnc/ifchange/compare/v0.3.2...v0.3.3) (2026-11-21)


### Bug Fixes

* allow initial IfChange adoption ([#63](https://github.com/slnc/ifchange/issues/63)) ([06f9101](https://github.com/slnc/ifchange/commit/06f9101db65671bdb8f63b5544fb4a0424e5067a))

## [0.3.2](https://github.com/slnc/ifchange/compare/v0.3.1...v0.3.2) (2026-08-21)


### Bug Fixes

* recognize LINT directives in extensionless Makefiles ([#53](https://github.com/slnc/ifchange/issues/53)) ([277063a](https://github.com/slnc/ifchange/commit/277063ac79ea1f33d85ff44689bbe4aeb0bec1af))

## [0.3.1](https://github.com/slnc/ifchange/compare/v0.3.0...v0.3.1) (2026-07-30)


### Bug Fixes

* **deps:** bump crossbeam-epoch and anyhow to clear RUSTSEC advisories ([#49](https://github.com/slnc/ifchange/issues/49)) ([cd7efd7](https://github.com/slnc/ifchange/commit/cd7efd7d0fde568d47b8121324fa2a2d4dc12cd8))

## [0.3.0](https://github.com/slnc/ifchange/compare/v0.2.1...v0.3.0) (2026-03-21)


### Features

* add go.mod support ([#30](https://github.com/slnc/ifchange/issues/30)) ([8bcb8bf](https://github.com/slnc/ifchange/commit/8bcb8bf3e37be058dd861551a745712db3fc8c04))
* support multi-line ThenChange ([#31](https://github.com/slnc/ifchange/issues/31)) ([af149f5](https://github.com/slnc/ifchange/commit/af149f581ecce4cdf63263fe871789890cd3039e))
* validate ThenChange targets and support directory targets ([#32](https://github.com/slnc/ifchange/issues/32)) ([685addd](https://github.com/slnc/ifchange/commit/685adddea6dfb57cf6abbc1bf75a6fddd247aedb))


### Bug Fixes

* platform-specific npm packages for binary distribution ([#33](https://github.com/slnc/ifchange/issues/33)) ([aac4af8](https://github.com/slnc/ifchange/commit/aac4af8efd377e72c638d98773a542b3299acc8a))
* scan validates pairing, labels, and orphans ([#36](https://github.com/slnc/ifchange/issues/36)) ([c28d832](https://github.com/slnc/ifchange/commit/c28d832556c19ff8d2ec3ef2da396210096b8e4c))

## [0.2.1](https://github.com/slnc/ifchange/compare/v0.2.0...v0.2.1) (2026-03-15)


### Bug Fixes

* exclude directive lines from co-change trigger range ([#25](https://github.com/slnc/ifchange/issues/25)) ([b6b314b](https://github.com/slnc/ifchange/commit/b6b314bbe5e243a28b743dd67b2db30a1bfdb1fb))

## [0.2.0](https://github.com/slnc/ifchange/compare/v0.1.0...v0.2.0) (2026-03-10)


### Features

* add repo-root-relative paths support in ThenChange ([#21](https://github.com/slnc/ifchange/issues/21)) ([bb48538](https://github.com/slnc/ifchange/commit/bb485382ef859b87545c0a349df3a8d0fd01bce2))

## 0.1.0 (2026-03-07)


### Features

* implements ifchange ([311aaee](https://github.com/slnc/ifchange/commit/311aaee7ab8a3779bba2f58b91daa6836c1523da))

## 0.1.0 (2026-03-07)


### Features

* initial release of ifchange ([860af68](https://github.com/slnc/ifchange/commit/860af68fbdd48baed7866002adce016a95304303))

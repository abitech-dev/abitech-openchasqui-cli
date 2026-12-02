# @abitechdev/openchasqui-data-es-pe

## 0.4.0

### Minor Changes

- cf4973a: Fill more fields with values of the right format: province, postal code
  and country for `es-pe`, bank account numbers and CCI, base64 files as a
  valid PNG, and a company name when an object carries a RUC without
  surnames. An email-format field takes the example person's address. Fields whose value depends on the case keep the `"string"`
  placeholder so users see what to complete.

## 0.3.0

No changes in this release.

## 0.2.2

No changes in this release.

## 0.2.1

No changes in this release.

## 0.2.0

### Minor Changes

- 2d62c24: OpenChasqui now ships three packages. The CLI bundles the pipeline and every built-in plugin, `plugin-kit` also carries the plugin contract and the canonical model that lived in `openchasqui-spec`, and `data-es-pe` is unchanged. The other nine packages are no longer published; import their types from `@abitechdev/openchasqui-plugin-kit`.

## 0.1.2

### Patch Changes

- cccf0be: Spanish package descriptions for npm search.

## 0.1.1

### Patch Changes

- Spanish READMEs with installation and usage examples, and npm keywords.

## 0.1.0

### Minor Changes

- 9fa5781: Overlay 1.0, synthetic examples with Peruvian data, contract tests, policies, the Bruno emitter and the `init` and `verify` commands.

[![github-pages](https://github.com/munierujp/anohi-no-tweet/actions/workflows/github-pages.yml/badge.svg)](https://github.com/munierujp/anohi-no-tweet/actions/workflows/github-pages.yml)
[![lint](https://github.com/munierujp/anohi-no-tweet/actions/workflows/lint.yml/badge.svg)](https://github.com/munierujp/anohi-no-tweet/actions/workflows/lint.yml)
[![test](https://github.com/munierujp/anohi-no-tweet/actions/workflows/test.yml/badge.svg)](https://github.com/munierujp/anohi-no-tweet/actions/workflows/test.yml)

# #あの日のツイートを表示するやつ

X（旧Twitter）のポスト（ツイート）を指定した条件で検索するためのウェブアプリ

<div align="center">
  <img
    src="./meta/screenshot.png"
    width="300"
  >
</div>

## 公開

[本番サイト](https://anohi-no-tweet.munieru.app/) は独自ドメインのルートで配信します。
`main` への push または `main` での `github-pages` の手動実行で、`npm run generate` が生成した `.output/public` を GitHub Pages に公開します。

手元で静的サイトを確認するには、`.nvmrc` の Node.js と `package.json` の指定バージョンの npm を使います。

```sh
corepack npm ci
corepack npm run generate
corepack npm run preview
```

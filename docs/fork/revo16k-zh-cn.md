# Revo 16K 简体中文分支

本 fork 跟踪 `upstream/dev`，并在 `revo16k-adaptation` 分支维护 Phrozen
Sonic Mighty Revo 16K 配置与简体中文目录。

## Version rule

- 首次适配基于上游提交 `a75305d2`（DragonFruit `0.3.3`）。`upstream` 指向
  Open Resin Alliance，`origin` 指向 `tangrui-star/DragonFruit`。
- fork 版本格式为 `<上游版本>-revo16k.<本地修订号>`，当前为
  `0.3.3-revo16k.1`。以 `package.json` 为版本源；每次变更版本后运行
  `npm run sync:version`，让 Tauri 与 Cargo 版本保持一致。
- 每次可审阅的适配提交到 `revo16k-adaptation`。形成可用版本时打
  `revo16k-v<版本号>` 标签。合并较新的上游版本时，在本文记录上游提交，
  解决配置与语言目录冲突，再从该上游版本的 `.1` 开始本地修订号。

## Chinese interface

`src/locales/zh-CN.po` 是简体中文源目录；`src/locales/zh-CN.js` 从它生成。
首次启动默认简体中文；用户在设置中明确选择过的语言会保留。语言切换器也
保留英文和其他已发布语言。

当前 2,789 条界面文案由 macOS 本机翻译生成，并已修正树脂切片常用词汇；
初版仍需要在后续使用中继续人工校订。

用下面的命令构建简体中文桌面版：

```sh
npm run tauri:build:zh-cn -- --no-bundle
```

上游新增界面文案后，运行 `npm run i18n:extract` 更新目录，在 `zh-CN.po` 中
翻译新增条目，再运行 `npm run i18n:compile` 后构建。保留英文 message ID、
ICU 占位符和富文本标签原样不动。

## Printer profile

内置 Revo 16K 配置仍属实验版。尺寸和屏幕分辨率来自本机 CHITUBOX 配置；目前
还没有用已知可打印的 Revo 切片文件或实机校准件验证。首次显示的
“默认 405 nm 树脂（参数待确认）”只是占位树脂配置，必须确认树脂品牌和曝光
参数后才能用于正式打印。

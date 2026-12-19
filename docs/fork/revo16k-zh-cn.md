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
- CTB 双阶段回程参数由子模块 fork `tangrui-star/df-plugin-ctb` 的
  `revo16k-settings` 分支提供；合并上游时同步检查此子模块。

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

内置 Revo 16K 配置仍属实验版。尺寸和屏幕分辨率来自本机 CHITUBOX 配置；首次
显示的树脂参数现已替换为范思特刚性树脂（灰/红蜡颜色未区分）的实打基线：
0.05 mm、普通曝光 3.5 s、底层 5 × 50 s、6 层过渡；普通层抬升 5 + 3 mm
（45/60 mm/min），底层抬升 5 + 3 mm（60/60 mm/min），回程 6 + 2 mm
（普通层与底层，120/120 mm/min），抬升后等待 3 s。参数编辑器提供回程距离和
底层第二段回程距离，均对应 CTB 导出字段；旧版 Revo 范思特树脂副本启动时只补齐缺失值，
保留已经保存的回程参数。50 s 底曝有完成打印的记录，但拆盘较困难；
45 s 是未验证的候选值，未设为默认值。树脂瓶价未知，价格字段保持 0；瓶容量
尚未核实，当前 1000 ml 是应用默认值。首次正式打印仍应核对树脂颜色、批次、温度
和 LCD 镜像方向，并使用校准件验证。

3D 相机旋转、平移和缩放期间会自动降低渲染分辨率（最低 0.7×，或设备原始
DPR 的一半，取较高值），交互停止后约 180 ms 恢复完整分辨率，以减少高面数
模型拖动时的 GPU 帧负担。

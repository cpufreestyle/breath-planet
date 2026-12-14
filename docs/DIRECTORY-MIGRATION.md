# 目录迁移说明（2026-12-15）

仓库目录已改为程序/仓库名 `/Users/a1-6/AI Shared/repo/breath-planet`，旧目录
`/Users/a1-6/AI Shared/repo/space pro 比赛` 已不存在。主工程的唯一目录是 `space-pro/`。
仓库顶层旧 `app/` 只剩两个误落路径的图标，已归档到本地忽略目录
`.trash/migrated-app-20261214/`（附 `MANIFEST.txt`）；相同图标仍保留在
`space-pro/app/src/main/res/drawable/`，工程源码、资源和构建产物没有丢失。

Vibe Lab 镜像同步配方同步改为：

```bash
git subtree split --prefix=space-pro -b split-space-pro
git push -f <本镜像仓库> split-space-pro:main
```

旧 `--prefix=app` 配方在目录搬迁后已作废。本轮在 `space-pro/` 下实测
`:app:testDebugUnitTest :app:assembleDebug`，`BUILD SUCCESSFUL`，11 个测试类 63/63 全绿；
候选 APK SHA256 为 `89a7fdcd4b94b9253fea6b8715ac70ff0faf66d72725ab7d0eddc7a40cc8f134`。

# 在 Apple Silicon Mac 上构建跨屏散步

由[墨韵瞳（Moyuntong）](https://github.com/Moyuntong)移植并完成第一版双屏实测，使用 Codex 辅助。[共用菜单补丁](../menu-feedback.patch)保留忙碌提示，允许手动换屏打断自主漫游。

保留多肉奈的走跑、侧跳、上下换屏、缩小和撞墙逻辑。只在桌宠宿主适配屏幕信息、导航和校准。此目录只含开发者工具，需自备两份未重新打包的 ZIP。

1. 准备 [Coopanion 0.2.28 官方 macOS arm64 ZIP](https://github.com/Pal-AI-Lab/Coopanion/releases/download/v0.2.28/Coopanion-0.2.28-mac-arm64.zip) 和[第一版的配套源码包](https://github.com/Moyuntong/screenhop-for-coopanion/releases/download/screenhop-mac-arm64-preview-01/ScreenHop-mac-source.zip)。第二份文件也可以用原来的 screenhop-preview-01 Win64 ZIP。脚本会核对原包和补丁的 SHA-256。
2. 在装有 Git、Node.js、Python 3 和 Xcode 命令行工具的 Mac 上，从仓库根目录运行。替换引号中的路径。只需评审构建逻辑时，直接查看 [平台补丁](screenhop.patch) 和 [几何测试](geometry.cjs)。

```sh
bash mac/build.sh "/path/Coopanion-0.2.28-mac-arm64.zip" "/path/ScreenHop-mac-source.zip"
open "./跨屏散步 Mac.app"
```

脚本先在临时副本应用作者补丁，再应用 mac/screenhop.patch 和 menu-feedback.patch，检查语法、几何和本地临时签名。输出在当前目录，已有同名文件会停止。请勿将生成的应用提交到仓库或作为官方包分发。应用使用独立标识和 ~/Library/Application Support/ScreenHop-Preview-Mac 数据目录。退出后移走应用即可保留数据，删除数据目录会一并清除试用记录。

## 验收

- 使用扩展显示，右键空闲桌宠，打开「跨屏散步 · 多肉奈创作」。选目标屏，分别跑过去、走回来。观察起跳、落地和实际所在屏。自主散步时选另一屏应直接改道。对话、拖拽和已有移动任务不应被抢占。取消菜单不换屏，也不应出现拒绝提示。
- 在「屏幕位置和大小」打开对照尺。Mac 用逻辑点计算相邻关系，只在对照尺换算和显示倍率时使用渲染比例。系统尺寸是估算值，可手动校准。无序列号的屏幕重连后可能需要重校。
- 留出助跑距离，在正常动效下试全力撞墙。放大后选更小的屏幕，核对缩小提示。保存校准后重启再核对。

墨韵瞳第一版的实测环境为 Apple Silicon、左右错层的 1× 和 2× 两块屏。上下叠放仅做几何测试。Intel 和热插拔待测。[Windows 复测记录](../BUILD.md)。范围限第一版右键交互，不包含后续版本的对话自主换屏。

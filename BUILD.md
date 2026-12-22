# 跨屏散步 · 试用与构建

## 想直接试试

[墨韵瞳发布的 Mac 第一版](https://github.com/Moyuntong/screenhop-for-coopanion/releases/tag/screenhop-mac-arm64-preview-01)适用于 Apple 芯片，使用本地临时签名，未经 Apple 公证。第一版还没有忙碌提示。Windows 第一版的[校验清单](./SHA256SUMS.txt)只对应当时发出的原包。

## 想用带提示的版本

先下载本仓库的完整源码并解压，再从[墨韵瞳的发布页](https://github.com/Moyuntong/screenhop-for-coopanion/releases/tag/screenhop-mac-arm64-preview-01)下载 `ScreenHop-mac-source.zip`，保留压缩包原样。里面的 `v0.2.28.patch` 和多肉奈的第一版 Windows 试用包里那份完全相同。两边都用这份改动，再依次应用[菜单修复](./menu-feedback.patch)和[助跑修复](./runup.patch)。

### Windows 64 位

1. 准备 Git 和 Python 3.10 或更新版本。下载 [Coopanion 0.2.28 官方便携版](https://github.com/Pal-AI-Lab/Coopanion/releases/download/v0.2.28/Coopanion-0.2.28-win-x64-portable.zip)。
2. 把这两个原始 ZIP 放在 `build-windows.py` 旁边，在这个文件夹打开终端，运行下面的命令。

```powershell
py -3 build-windows.py Coopanion-0.2.28-win-x64-portable.zip ScreenHop-mac-source.zip
```

3. 将生成的 `ScreenHop-Windows-x64-preview-02.zip` 解压到新文件夹，打开 `Coopanion.exe`。请保留平时用的版本和数据，不要覆盖安装。脚本会核对原包和补丁，遇到同名输出文件会停止。

### Apple Silicon Mac

按[墨韵瞳的 Mac 构建说明](./mac/README.md)准备官方 Mac 原包。在本仓库根目录运行新版 `mac/build.sh`，会在本地签名前应用同一份菜单修复。直接下载旧应用不会自动更新。

## 当前源码的手动换屏

桌宠自己走、跑、张望或坐下时，选好另一屏即可改道。外部指定的走跑任务仍受保护。起跳、拖拽、睡眠和对话期间不会排队补发换屏请求。这个变化只针对手动换屏，不改变撞墙。

构建后可用 Node.js 22 或更高版本运行 `node test-roam.mjs "<桌宠包目录>"`。Mac 包目录是 `跨屏散步 Mac.app/Contents/Resources/app/node_modules/cortico-world-desktop-pet`，Windows 解压后是 `resources/app/node_modules/cortico-world-desktop-pet`。该测试检查动作来源和停止行为。双屏验收时，等她自行走动再选另一屏，确认一次选择就到达。用外部移动指令对照，原任务应继续。

## 02 发布快照的测试记录

[墨韵瞳发现的问题](https://github.com/DUOROUNAI/screenhop-for-coopanion/issues/2)在 Windows 第一版上也能复现。桌宠自己散步时选「跑过去」，菜单关了，她还沿着原来的路走，屏幕上没有提示。

| 操作 | 修复后在 Windows 上的结果 |
| --- | --- |
| 散步或起跳时选「跑过去」 | 提示「请等当前动作结束后再试」，约 2.4 秒后消失。原动作继续，不会稍后突然换屏。 |
| 取消选择 | 没有提示，也没有移动。 |
| 等她站稳，再选一次 | 从主屏跑到左侧竖屏、跳到下方小屏，两次都核对了窗口落点。 |

Windows 测试使用原版大肥鱼、独立数据目录和真实三屏窗口。测试程序自动选择原生菜单项，使用模拟的初始化消息，未接聊天服务。主屏 2560 × 1440，缩放 125%，另两块屏幕为 1080 × 1920 和 1920 × 462，缩放 100%。

墨韵瞳在 Apple Silicon Mac 上测过第一版的左右错层双屏，也在自己的临时版本验证过提示。本仓库的新版 Mac 构建已检查脚本语法、补丁和屏幕计算，尚未在 Mac 上重新打包实测。

跨屏散步由多肉奈创作。Mac 适配和问题定位由[墨韵瞳](https://github.com/Moyuntong)完成。原作、素材和其他贡献见[创作与致谢](./README.md#创作与致谢)。本次改动沿用 [Coopanion 的 AGPL-3.0-or-later 许可和附加说明](https://github.com/Pal-AI-Lab/Coopanion/blob/8d3b478fcd37d735608e2a9b12a36ce1762636e2/LICENSE)。

## 贴边助跑回归

用支持跳跃的形象在屏幕边缘选择「跑过去」。空间足够时应先向屏内走几步，再转身助跑并起跳。普通平路走过去仍然步行，低动效和上下屏校准沿用原逻辑。已发布的 02 压缩包不包含这次改动。

用 Node.js 22 或更高版本运行 `node test-runup.mjs <构建后的桌宠包目录>`。Mac 目录为 `跨屏散步 Mac.app/Contents/Resources/app/node_modules/cortico-world-desktop-pet`，Windows 解压后为 `resources/app/node_modules/cortico-world-desktop-pet`。脚本检查动作、取消和落点计算。双屏窗口切换需另行实测。

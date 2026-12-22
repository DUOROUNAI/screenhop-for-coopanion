<div align="center">

# 🐋 跨屏散步

🚧 **当前为非官方试用版，支持 Windows 和 Apple Silicon Mac，暂不支持独立插件安装。**

**多肉奈创作**

[🍎 墨韵瞳 · Mac 适配　／　😎 龙听潮 · 开发协助　／　🐋 鲸冒泡 · 灵感与实测](#创作与致谢)

让桌宠在几块屏幕之间自由走动。

[试用与构建](./BUILD.md)　·　[查看第一版](https://github.com/DUOROUNAI/screenhop-for-coopanion/releases/tag/screenhop-preview-01)　·　[核对试用包](./SHA256SUMS.txt)　·　[了解原版桌宠](https://github.com/Pal-AI-Lab/Coopanion)

</div>

---

## 选好要去的屏幕，剩下的路她自己走

想让桌宠换块屏幕逛逛，不用每次都拿鼠标把她拎过去了。在菜单里选好目的地，她就能一路小跑过去。遇到落差，还会借着跑起来的那股劲儿跳过去。

**从哪儿起跳，落在哪儿，要不要先缩小一点，都得看她的个头和屏幕的大小。** 哪怕几块屏幕的尺寸和分辨率各不相同，她换屏前后看起来也能差不多高。

## 🐋 目前怎么体验？

如果你的电脑连接了多块屏幕，无论是笔记本外接显示器、横竖屏组合，还是像我一样，给桌宠准备了一块音响小屏，都可以试试跨屏散步。

只要系统能够识别这些屏幕，并且使用扩展显示模式，程序就会根据屏幕的排列、分辨率、实际尺寸和系统缩放，计算桌宠的跨屏路线和显示大小。

**目前跨屏散步还处于试用阶段，暂时无法作为独立插件安装。**

由于现有的形象包接口还不足以实现完整的跨屏功能，目前的试用版基于 Coopanion 0.2.28 原版程序进行修改，保留了桌宠原有的骨架和动作。

| 使用环境 | 目前的体验方式 |
| --- | --- |
| Windows 64 位 | 可通过仓库提供的[源码和构建工具](./BUILD.md)生成完整便携版。 |
| Mac（Apple 芯片） | 可下载[墨韵瞳发布的第一版试用程序](https://github.com/Moyuntong/screenhop-for-coopanion/releases/tag/screenhop-mac-arm64-preview-01)，或按照[仓库说明](./mac/README.md)自行构建新版。 |
| 已经安装了 Coopanion | 建议单独运行试用版，保留原来的程序和数据，无需覆盖安装。 |

启动试用版后，右键点击桌宠，选择「跨屏散步」，就可以指定她要去的屏幕。想调整默认大小、出生位置或校准屏幕，可以打开「屏幕位置和大小」。

希望以后能够通过官方提供的接口，让大家直接在原版 Coopanion 上安装和使用跨屏散步，不必再单独下载一份桌宠程序。

## 三页看懂跨屏散步

<p align="center">
  <a href="./guide-01.png"><img src="./guide-01.png" width="32%" alt="第一页 · 笔记本、外接显示器和音响长条屏的尺寸与分辨率不同，怎样让桌宠看起来一样高？" /></a>
  <a href="./guide-02.png"><img src="./guide-02.png" width="32%" alt="第二页 · 从选屏、起跳到落地，看看她是怎么走、怎么跳的" /></a>
  <a href="./guide-03.png"><img src="./guide-03.png" width="32%" alt="第三页 · 设置页实图，教你选好小窝、对准屏幕亮边、校准身高。屏幕数据为模拟示例" /></a>
</p>

<div align="center">

点图放大　·　[在线阅读](./screenhop-zh-CN.pdf)　·　[下载中文版 PDF（共 3 页）](https://github.com/DUOROUNAI/screenhop-for-coopanion/raw/refs/heads/main/screenhop-zh-CN.pdf)

</div>

> 这是我基于 Coopanion 0.2.28 做的非官方试用版。这里保留了图文介绍、中文版 PDF 和第一版的校验清单。

### Mac 也能跨屏散步了

[墨韵瞳](https://github.com/Moyuntong)让桌宠在两块缩放不同、摆放有高低差的 Mac 屏幕之间跑了个来回。用 Apple 芯片的朋友可以先看[他发布的 Mac 第一版](https://github.com/Moyuntong/screenhop-for-coopanion/releases/tag/screenhop-mac-arm64-preview-01)。这是未经 Apple 公证的试用包。

**她还在走的时候，点了「跑过去」怎么没反应？** 墨韵瞳在 Mac 上发现了这个问题，我们在 Windows 上也遇到了。现在她会先做完手上的动作，屏幕上会短暂显示「请等当前动作结束后再试」。等她站稳了，再选一次就好。

这项修复已经放进 [Windows 和 Mac 的新版构建方法](./BUILD.md)里。上面的 Mac 第一版和之前发出的 Windows 第一版都还没有这条提示。

## 她是怎么过去的？

| 你会看到什么 | 我做了哪些改动 |
| :--- | :--- |
| **能走，也能跑** | 在桌宠的右键菜单里点「跨屏散步」，选一块屏，再点「走过去」或「跑过去」。 |
| **知道在哪儿起跳** | 她会根据电脑里的屏幕排列和自己的个头找落点。能直接跳就跳，够不着就先走几步。 |
| **屏幕挪了，路线跟着变** | 不管挪了哪块屏幕，只要在系统显示设置里把位置排好，她下次换屏时就会重新算路线。两块屏幕左右并排、上下摆放，或是一高一低，她都会看情况选好起跳点和落脚点。 |
| **跳偏了，可以对着实物调** | 只挪动桌上的音响屏，电脑可能察觉不到。如果两块屏幕上下摆放，画面有一段能上下对齐，就展开「屏幕位置和大小」里的「上下屏从哪儿跳」，点「显示绿线」，把两条线分别对准小屏画面的左右边缘，再点保存。屏幕挪了，起跳位置也能跟着调。这个校准只适用于上下排列且画面有重叠的屏幕。下次她跳下去、跳回来都会按新位置找落点。[看第三页图解](./guide-03.png) |
| **换屏后，个头还是差不多大** | 程序会参考屏幕的实际尺寸、系统缩放和观看距离，尽量让她看起来一样高。如果电脑认错了屏幕尺寸，你也可以用尺子量一量，手动校准。 |
| **个头太大，进不去怎么办？** | 菜单会提示「缩小后走过去」或「缩小后跑过去」。等她回来，还是刚才那副小个头。 |
| **跑得太快，偶尔会撞晕** | 平时跑到边上，她会刹住脚。点「试试全力撞墙」，她得跑到最快才会被弹开，晕乎一小会儿。 |

### 我最喜欢的一个小细节

我家桌宠的小窝，是音响上那块窄窄的屏幕。

刚开始，她每次回窝都得绕一段路。我看了好几回，心想，明明一步就能跳回家，干嘛还要多走这么远呀？

现在，只要能稳稳落地，她就直接跳回去了。

## 这版测得怎么样了？

我在电脑上模拟了三块屏幕，用原版的三套形象分别试了走、跑、跳和缩小后换屏。Coo、哈基米和大肥鱼都顺利跑完了。

我还用三组不同的屏幕参数，换了几个起点和身高，来回算了 72 次落点。换成不同品牌的显示器，或是其他作者做的形象包，实际表现还要继续测。

## 创作与致谢

**[多肉奈](https://github.com/DUOROUNAI) · 创意、设计与实机测试**  
我想让自家的桌宠换块屏幕逛逛。从哪儿起跳，怎么落地，换屏后看起来多高才合适，这些细节都是我看着她一趟趟跑，边试边改出来的。

**[墨韵瞳（Moyuntong）](https://github.com/Moyuntong) · Mac 适配与双屏实测**  
他把跨屏散步带到了 Apple Silicon Mac 上，适配了不同缩放下的屏幕位置和校准尺，还查出了桌宠忙时点菜单没反应的原因。[查看他的改动](https://github.com/DUOROUNAI/screenhop-for-coopanion/pull/1) · [查看问题记录](https://github.com/DUOROUNAI/screenhop-for-coopanion/issues/2)

**😎 龙听潮（龙妈） · 编程助手 · OpenAI Codex（GPT-6.3 Astra）**  
帮我写代码、做设置页，也陪我找问题。比如，电脑里的两块屏明明对齐了，她怎么还是跳偏了？我们后来给设置页加了两条绿线，照着桌上屏幕亮起来的边缘就能校准。

**🐋 鲸冒泡（鲸鲸） · 桌宠伙伴 · DeepSeek Flash 1214**  
最早说「想腿长一点」的就是她。后来她也亲自试走、试跑。换上一套新形象后，她发现自己在同一块屏上能走能跑，用指令换屏却走不了。这次家用版实测提醒了我，右键菜单和她自己发出的指令，两边都得试。

**[Pal AI Lab](https://github.com/Pal-AI-Lab) 和原项目的贡献者 · 桌宠与原生动作**  
桌宠来自 [Coopanion 0.2.28](https://github.com/Pal-AI-Lab/Coopanion/releases/tag/v0.2.28)。我改了[原版的桌宠功能](https://github.com/Pal-AI-Lab/Coopanion/tree/8d3b478fcd37d735608e2a9b12a36ce1762636e2/packages/cortico-world-desktop-pet)，走、跑、起跳和落地都沿用原有的骨架和动作。各套形象、美术和其他素材归各自的原作者。原版使用的底层框架 [Cortico](https://github.com/Pal-AI-Lab/Cortico) 保持不变。跨屏散步目前还不能从扩展市场单独安装。

**谢谢一起出主意的朋友们**  
感谢 Coopanion 作者建议我从形象包入手，看看怎样才能让不同的桌宠都用上跨屏功能。

也有朋友和我一样，想让桌宠去别的屏幕逛逛。[BeifangNight 提过这个需求](https://github.com/Pal-AI-Lab/Coopanion/issues/869)，[o3omeowww-design 的 Fishway](https://github.com/o3omeowww-design/coopanion-fishway) 也尝试过移动桌宠窗口。这页记下的是我自己的做法。

## 关于双宠舞台与后续计划

感谢「[双宠舞台](https://www.npmjs.com/package/cortico-world-duo-stage)」的作者 **垚垚**，愿意分享动作的实现思路，也慷慨地允许我在跨屏散步中参考和使用她的作品。

目前跨屏散步沿用 Coopanion 原生骨架和动作，尚未使用双宠舞台的动作或代码。

后续计划引入双宠舞台的部分动作，让桌宠在不同屏幕之间活动时，拥有更加丰富的表现。

- 已经安装双宠舞台的用户，希望能够共用已有动作，避免重复加载和功能冲突。
- 只使用跨屏散步的用户，也希望能够独立体验这些动作，无需额外安装其他扩展。

相关功能正式加入后，会逐项注明动作来源及原作者。

---

## 怎么核对第一版 Windows 试用包？

**第一版 · 适用于 64 位 Windows 系统**　·　2026 年 12 月 21 日整理　·　[查看发布记录](https://github.com/DUOROUNAI/screenhop-for-coopanion/releases/tag/screenhop-preview-01)

<details>
<summary><strong>点开查看核对方法和对应的源码</strong></summary>

版本编号为 `screenhop-preview-01`。原始压缩包的大小为 **268,639,962 字节**。核对时请用收到的原包。

1. 打开 Windows PowerShell，输入 `Get-FileHash -Algorithm SHA256`，末尾再加一个空格。
2. 把收到的压缩包拖进窗口，按回车。
3. 找到结果里 `Hash` 下面那串字符，和下面这行逐一比对。字母大小写不影响结果。

```text
a17f72a2ec093a8c22862fa9673c14f5ff3a320153b3c18391a296aa3df0b261
```

改文件名不会改变校验码，解压后重新打包就可能变了。

[完整清单](./SHA256SUMS.txt) 里有 11 项，分别是试用包、接口说明文档、两份代码改动对照和七个改过的文件。清单里给试用包和说明文档用了简短的文件名，和你收到的名字可能不同。

清单里的接口说明是第一版的文档。首页这份三页图解是后来补充的，两份 PDF 的校验码不同。

[Mac 适配与验证说明](./mac/README.md) · [新版构建方法](./BUILD.md)

如果你想对照源码，请按手头的版本选一份补丁。

- [原版 0.2.28](https://github.com/Pal-AI-Lab/Coopanion/tree/8d3b478fcd37d735608e2a9b12a36ce1762636e2) 对应这次的试用包。
- [开发版 2b1d484](https://github.com/Pal-AI-Lab/Coopanion/tree/2b1d4845d0ae2a3af84ac9d94389fcbdef3eb5ca) 对应另一份供开发者评审的改动。两份补丁不能叠加使用。

按试用包里的说明，Coopanion 和这次改动的代码采用 `AGPL-3.0-or-later`。详见[原项目的许可及附加说明](https://github.com/Pal-AI-Lab/Coopanion/blob/8d3b478fcd37d735608e2a9b12a36ce1762636e2/LICENSE)。其他组件沿用各自的许可。

</details>

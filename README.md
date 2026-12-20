<div align="center">

# 🐋 跨屏散步 · ScreenHop

**多肉奈创作**

让桌宠从你眼前这块屏，走到旁边那块屏。

`原型记录 01`　`Windows x64`　`Coopanion 0.2.28`

[版本校验清单](./SHA256SUMS.txt)　·　[Coopanion 原作](https://github.com/Pal-AI-Lab/Coopanion)　·　[跨屏走动讨论](https://github.com/Pal-AI-Lab/Coopanion/issues/869)

</div>

---

## 如果小窝就在脚下

主屏下方摆着一块窄窄的音响屏。桌宠站在主屏右边，低头一看，脚下刚好是她的小窝。

**这时候，为什么还得跑到屏幕正中间才能跳？**

跨屏散步从这个问题开始。现在，脚下有地方落脚，她就能就地起跳，在下方对应的位置出现。要是脚下悬空，她会先往旁边走几步，找到最近的安全起跳点。

> **这次公开的是设计说明和版本校验清单。** 这是一份非官方 Windows 原型记录。完整程序、源码补丁、形象和服装素材均未在本仓库发布。

## 一趟散步，五个细节

| 桌上的情景 | 她会怎么做 |
| :--- | :--- |
| **上下两块屏，宽度不同** | 在两屏重叠的范围里，尽量从脚边起跳。边缘还要留出能让身体站稳的空间。 |
| **旁边的屏高了一截** | 从相邻的侧边出发。地面差不多高就走过去，有落差就跳上去或跳下来。 |
| **系统里的位置和实物对不上** | 按系统排列认方向，再按你校准的两块屏幕亮边，找出真正对得上的落点。 |
| **换了屏，身高也跟着变** | 参考显示尺寸、系统缩放和观看距离，尽量让她看起来一样大。屏幕尺寸报错了，可以用尺子校准。 |
| **小窝装不下现在的她** | 菜单会提示需要缩小。选好再出发，回大屏也保留刚带过来的身高。 |

这一版从桌宠的右键菜单出发。窗口负责认路、找落点，形象负责表现走跑、起跳和落地。沿用原有动作与骨架，另加了跨屏衔接和全力冲刺时的碰墙反馈。

**测试进度**　已用原版三套形象在独立环境模拟多屏走跳。打包后的完整程序仍待真实多屏验证，第三方形象需要分别测试。当前记录只涵盖 Windows 版。

## 创作与来源

| 署名 | 对应的工作 |
| :--- | :--- |
| **[多肉奈](https://github.com/DUOROUNAI)** | 跨屏散步的交互设计、Windows 原型改动与测试。使用 AI 辅助开发。 |
| **[Pal AI Lab · Coopanion](https://github.com/Pal-AI-Lab/Coopanion/releases/tag/v0.2.28)** 与原项目贡献者 | 原版桌宠软件、[内置桌宠模块](https://github.com/Pal-AI-Lab/Coopanion/tree/8d3b478fcd37d735608e2a9b12a36ce1762636e2/packages/cortico-world-desktop-pet)、共用身体与原生动作。形象、美术及其他素材归各自原作者。 |
| **[Pal AI Lab · Cortico](https://github.com/Pal-AI-Lab/Cortico)** 与原项目贡献者 | Coopanion 使用的底层框架。本原型没有修改 Cortico，也没有作为独立 World 扩展上架。 |

**社区交流**　感谢 Coopanion 作者对形象包接口方向的建议，也感谢[双宠舞台](https://www.npmjs.com/package/cortico-world-duo-stage)作者愿意分享动作实现。这个版本的走跳基于 Coopanion 自带的动作，不需要安装双宠舞台。

**相关工作**　[o3omeowww-design 的 Fishway](https://github.com/o3omeowww-design/coopanion-fishway) 探索了窗口移动方案，[BeifangNight 在 Coopanion 提出的 #869](https://github.com/Pal-AI-Lab/Coopanion/issues/869) 讨论了桌宠跨显示器走动的需求。这里记录的是多肉奈这份原型的具体实现，不主张首创所有桌宠跨屏方式。

## 版本留档

**`screenhop-preview-01`**　·　2026 年 12 月 21 日整理　·　公开时间以 GitHub 发布记录为准

[查看 11 项校验值](./SHA256SUMS.txt)　·　[查看原版许可](https://github.com/Pal-AI-Lab/Coopanion/blob/8d3b478fcd37d735608e2a9b12a36ce1762636e2/LICENSE)

<details>
<summary><strong>拿到了原始试用包？展开核对文件和源码版本</strong></summary>

Windows 便携试用包共 **268,639,962 字节**。原始 ZIP 的 SHA-256 为

```text
a17f72a2ec093a8c22862fa9673c14f5ff3a320153b3c18391a296aa3df0b261
```

在 Windows PowerShell 中输入 `Get-FileHash -Algorithm SHA256`，按一个空格，把 ZIP 拖入窗口，按回车。将结果与上面这行对照，字母大小写可以忽略。只改文件名不会影响结果，重新压缩可能会改变它。

清单列出试用 ZIP、接口说明 PDF、两份源码差异及七个改动文件。ZIP 和 PDF 用通用文件名标记。七个文件都在 Coopanion 内置桌宠模块中，涉及窗口、桌宠页面、形象通信和共用身体。

- [v0.2.28 对应源码](https://github.com/Pal-AI-Lab/Coopanion/tree/8d3b478fcd37d735608e2a9b12a36ce1762636e2) 对应试用包中实际使用的改动。
- [开发分支快照 2b1d484](https://github.com/Pal-AI-Lab/Coopanion/tree/2b1d4845d0ae2a3af84ac9d94389fcbdef3eb5ca) 对应另一份供评审的源码差异。两份差异分别使用，不能叠加。

原型随包说明将 Coopanion 及本次代码改动标为 `AGPL-3.0-or-later`。原项目另附的许可说明见上方链接，其他组件保留各自许可。

</details>

# Darcula for DeepSeek Harness

<img width="1163" height="766" alt="image" src="https://github.com/user-attachments/assets/cc293977-2102-46dc-a724-e2deaaa2cdfc" />


让 DeepSeek Harness 的界面更像经典 JetBrains IDE。深色采用 Darcula 的石墨灰界面与低饱和蓝色；浅色采用与之配套的 IntelliJ Light 风格。两套模式共享同一套组件造型，不只是替换背景色。

| 区域 | 样式变化 |
| --- | --- |
| 窗口、侧栏和标签页 | Windows 内容框改为直角；标题和右侧工具条使用同一块实色面，窗口分栏用细线区分，会话树用方正的选中行，页签用全宽底线 |
| 空白会话和输入区 | 空白会话保留标志和工作区选择，但移除装饰背景；聊天输入框工具条用独立底色，不随上方的任务、目标等卡片一起铺开 |
| 表单和按钮 | 小圆角矩形替代发送、添加、下拉按钮和开关的胶囊外形；保留原生焦点、禁用和错误反馈 |
| 菜单、浮层和卡片 | 大面板与菜单为直角，采用不透明底色、细描边和小阴影；拖拽浮窗仍可缩放 |
| 消息、代码和滚动条 | 消息改用方形面板和侧边线；代码块有独立标题栏与语法高亮，滚动条更宽 |

## 从 GitHub 安装

需要 DSH **0.2.2-rc.5** 或更新版本（低于 **0.3.0**）。无需发布到 npm，也无需下载 FlatLaf、安装依赖或运行构建脚本。

1. 在 DSH 侧栏打开 **插件 → 添加插件**。
2. 粘贴以下 Git 地址，按界面提示安装并启用：

   ```text
   github:MrXiaoM/dsh-theme-darcula
   ```

如果已经安装 DSH CLI，可用下面的命令。将 `desktop` 替换为实际使用的 profile 名称：

```sh
dsh plugin --profile desktop add 'git+https://github.com/MrXiaoM/dsh-theme-darcula.git'
```

如果不能直接从 GitHub 安装，可先 `git clone https://github.com/MrXiaoM/dsh-theme-darcula.git`，再在 **添加插件** 中输入克隆目录的绝对路径。还没推送到 GitHub 的本地修改同样可以用目录安装。

## 切换与还原

- **设置 → 通用设置 → 外观 → 浅色**：IntelliJ Light 风格。
- **设置 → 通用设置 → 外观 → 深色**：经典 Darcula 风格。
- **跟随系统**：随系统切换这两套样式。插件不添加额外的外观选项，也不会改写此偏好。
- 在 **插件** 页停用 **Darcula 主题**，恢复当前浅色或深色对应的 DSH 原样。如果 DSH 提示需要重启，请按提示操作。

主题只改 DSH 自己渲染的界面，不替换组件或改写键盘、拖拽逻辑。头像、状态点、加载图标和单选按钮仍可为圆形；系统对话框、嵌入的第三方网页和终端输出的 ANSI 颜色不受主题控制。代码字体会优先使用本机已有的 JetBrains Mono，但 DSH 设置里的自定义字体优先级更高。

控件样式按 DSH 0.2.2-rc.5 的界面结构适配；如果以后 DSH 改动组件结构，一些局部样式可能需要更新。若同时使用其他主题插件，建议只启用一个，避免覆盖相同的样式。

## 开发

`npm test` 运行无依赖的 Node.js 测试。修改 JavaScript 后，在 DSH 中重新加载插件；如果本地目录里的修改未生效，重启 DSH 再检查。可在浅色和深色下分别检查输入和发送、侧栏选中、打开/关闭菜单、表单错误提示、标签切换、代码高亮，以及停用后是否还原。

## 设计参考

参考了 [FlatLaf 3.6](https://github.com/JFormDesigner/FlatLaf/tree/3.6) 的 [Darcula](https://github.com/JFormDesigner/FlatLaf/blob/3.6/flatlaf-core/src/main/resources/com/formdev/flatlaf/FlatDarculaLaf.properties)、[IntelliJ](https://github.com/JFormDesigner/FlatLaf/blob/3.6/flatlaf-core/src/main/resources/com/formdev/flatlaf/FlatIntelliJLaf.properties) 和[通用控件参数](https://github.com/JFormDesigner/FlatLaf/blob/3.6/flatlaf-core/src/main/resources/com/formdev/flatlaf/FlatLaf.properties)。FlatLaf 由 FormDev Software GmbH 开发，基于 [JetBrains IntelliJ IDEA Community Edition](https://github.com/JetBrains/intellij-community) 的视觉风格，并采用 [Apache-2.0](https://github.com/JFormDesigner/FlatLaf/blob/3.6/LICENSE)。本插件不包含 FlatLaf 库、上游图片或 JetBrains 字体，不是 JetBrains 官方产品。

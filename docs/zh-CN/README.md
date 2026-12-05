# Diary（简体中文）

Diary 是一款 Obsidian 社区插件，可把仓库中的普通 Markdown 笔记显示为日历和时间轴。无需迁移到专用数据库或文件格式，即可在年度、月度、单日和3日视图之间切换。

完整文档：[English](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/en/README.md) | [Deutsch](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/de/README.md) | [Español](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/es/README.md) | [Français](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/fr/README.md) | [日本語](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/ja/README.md) | [简体中文](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/zh-CN/README.md) | [繁體中文](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/zh-TW/README.md) | [한국어](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/ko/README.md)

## 概览

| 项目 | 值 |
| --- | --- |
| 插件 ID | `diary` |
| 当前版本 | `1.29.0` |
| 最低 Obsidian 版本 | `1.7.2` |
| 支持平台 | 桌面 / 移动端 (`isDesktopOnly: false`) |
| 默认语言 | `en` |
| 默认计划文件夹 | `Planner` |

## 更新记录

- `1.29.0`: 在移动端和紧凑布局中，将年度规划器的月份宽度按钮移至月份标题旁，并改进键盘焦点和展开状态的无障碍支持。
- `1.28.0`: 创建待办笔记时可选择已完成状态，适用于普通笔记、重复事件和外部日历事件。新笔记默认仍为未完成。
- `1.27.0`: 支持在创建重复事件和外部日历事件的笔记前进行编辑，使用与文件选项相同的输入控件。重复事件笔记会复制源笔记的正文和自定义属性。
- `1.26.2`: 移除社区源代码检查发现的不必要的 TypeScript 类型断言，运行行为不变。
- `1.26.1`: 优化规划视图渲染、提醒和重复事件计算，减少保存设置时的不必要处理。
- `1.26.0`: 新增外部日历显示时区设置，默认使用设备时区。日期、详情和时间轴使用同一时区，修复清晨事件显示在 UTC 前一天的问题。
- `1.25.0`: 新增侧边栏默认视图设置，可选择年度、月历、月度列表、每日或 3 天。新侧边栏默认使用月历，恢复已有侧边栏时保留上次的视图。
- `1.24.0`: 改进全部 8 种语言的界面文案，翻译自定义日历的输入错误提示，修复窄屏设置标签被截断的问题，并按所选语言显示年月标题。
- `1.23.1`: 保留旧版 `color` 列表中的第一个颜色，用于显示和关联调色板。
- `1.23.0`: 新增多种日期格式识别、各类笔记默认创建格式、命名关联颜色及节假日颜色设置。
- `1.22.0`: 月度网格固定显示六周，包含相邻月份的日期、笔记、事件和节假日。即使跨年，日期选择和笔记创建也使用实际日期。
- `1.21.0`: 月度 ribbon 图标现在在主工作区打开月度网格计划器。侧边栏请使用 **Open monthly planner in sidebar** 命令。
- `1.20.2`: 修复移动设备上侧边栏判断失败的问题。创建或打开笔记时，文件会在主工作区的新标签页中打开，侧边栏计划器保持不变。

更早的变更请参阅 [Releases](https://github.com/POBSIZ/obsidian-diary/releases)。

[1.23.1 发布记录（英文）](../releases/1.23.1.md)汇总了 #4、#5 的改进、验证结果、发布状态和议题回复。

## 日期格式与关联颜色

在**日期格式**中分别添加日、月、年笔记的识别格式，并为每组选择一个**默认创建格式**。`YYYY-[M]MM-DD`生成`2026-M10-13.md`，`YYYY-[M]MM`生成`2026-M10.md`，`YYYY-[Year]`生成`2026-Year.md`。日笔记格式分别使用一次`YYYY`、`MM`、`DD`，月笔记格式分别使用一次`YYYY`、`MM`，年笔记格式使用一次`YYYY`。紧邻标记的固定文字用方括号包围。文件夹路径和`.md`应填入计划笔记路径设置。

修改默认格式不会重命名现有文件。移动笔记日期时也保留原格式。创建代表笔记前会查找符合识别格式的已有笔记：日笔记在所选文件夹中查找，年、月笔记在计算所得路径的父文件夹中查找。如果有多个候选，由你选择要打开的笔记。多个格式对同一文件名的日期或日期标记结构产生不同解析时，该文件会被视为有歧义，从规划器中排除，并列在设置中。更新后，日笔记默认创建格式仍为`YYYY-MM-DD`，有效的旧日期格式设置仅加入识别列表。非空的年、月笔记路径优先于默认格式。现有路径模板保持原有解释，直到被编辑；新增或编辑后的模板支持`[固定文字]`。

在**调色板**中为颜色命名、修改色值、归档或恢复项目。笔记可使用主题颜色、独立固定颜色或关联的调色板项目。修改调色板会更新关联笔记的显示，无需重写每个文件。归档会把项目从新选择中隐藏，同时保留现有关联和最后的颜色。**关联现有颜色**会先显示当前扫描范围内使用相同颜色的日笔记和范围笔记，只修改选中的笔记。初始状态下不选中任何笔记。**管理关联笔记**可改为其他项目，或解除关联并保留当前颜色。

**节假日颜色**支持主题、固定和调色板颜色，并应用于各规划器。关联笔记保存`diary_color_id`和备用`color`；项目缺失时使用备用色。`date_start`和`date_end`仍使用ISO日期。

## 截图

截图使用了一个临时演示文件夹，其中包含全天、定时、范围、待办和计划笔记。窄屏示例展示了同一界面在横向空间不足时的效果；拍摄后已删除演示文件夹。

### 桌面端

![Yearly planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/yearly-planner.png)

![Monthly grid planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/monthly-grid.png)

![Monthly list planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/monthly-list.png)

| 单日时间轴 | 3日时间轴 |
| --- | --- |
| ![Daily timeline planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/daily-planner.png) | ![3-day timeline planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/three-day-planner.png) |

### 窄屏布局

| 月度网格 | 月度列表 |
| --- | --- |
| ![Narrow monthly grid](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/mobile-monthly-grid.png) | ![Narrow monthly list](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/mobile-monthly-list.png) |

## 主要功能

- **年度计划器**：用 `12 个月 × 31 天` 的表格查看日期笔记和范围笔记。调整后的月份单元格宽度会在重新加载后保留。
- **本地化界面**：Diary 可在英语、德语、西班牙语、法语、日语、简体中文、繁体中文和韩语之间切换。
- **月度网格**：用大型日历网格查看一个月中的条目、范围条、节假日、日历叠加标签和外部日历叠加。 始终显示六周（42天），包含上个月和下个月的日期、笔记、事件和节假日。相邻月份使用柔和背景并显示月份，操作使用所选的实际日期。
- **月度列表**：按日期浏览整月计划，并用 `All`、`With notes`、`Upcoming` 筛选。
- **单日计划器**：在24小时时间轴上规划一天。全天区域会显示事件数量、支持折叠并记住状态。多日范围显示为连续的全天条或日期时间区间，带时间范围的边界可跨日期调整。20分钟以内的事件使用带时间提示和防重叠列布局的清晰紧凑卡片。
- **3日计划器**：用并列列比较连续三天。窄屏通过横向滚动保持列宽可读。
- **直接视图选择**：在年度、月度网格、月度列表、单日和3日视图间直接切换。
- **右侧边栏计划器**：在主工作区打开笔记的同时，把紧凑月度计划器保留在右侧边栏。
- **计划笔记面板**：在计划器上方创建和预览年度、月度笔记。初始文件名为 `YYYY.md` 与 `YYYY-MM.md`，具体名称遵循日期格式和计划笔记路径设置。展开/折叠状态会保存；移动端使用单独状态，初始为折叠。
- **日期和范围笔记**：根据单日和日期范围文件名，在计划器中显示对应条目。默认扫描整个仓库，也可以设置为只扫描计划文件夹。
- **重复事件**：以公历或备用日历为基准，每N天、周、月或年重复。发生项在选中前保持为虚拟日程。
- **颜色、待办和完成状态**：frontmatter 中的 `color`、`diary_color_id`、`todo`、`completed` 会反映在条目样式和标签上。颜色可选择主题颜色、固定颜色或关联的调色板项目。
- **节假日叠加**：显示支持界面语言地区的国家/地区节假日。选择节假日徽标可以查看名称。
- **备用日历标签**：可选显示一个紧凑标签，包括韩国农历、中国农历、檀纪、希伯来历、伊斯兰历、波斯历、印度国定历、佛历、日本年号、民国纪年、科普特历、埃塞俄比亚历等。所有选项文案都已覆盖支持的界面语言。
- **自定义日历叠加**：为幻想世界或跑团创建本地日历配置，定义月份、星期和简单闰日规则。自定义日期作为额外标签显示。笔记名遵循日期格式设置，日期值仍以公历为准。
- **外部日历叠加**：添加 `webcal://` 或 `https://` `.ics` 订阅源，手动或定时刷新，并以只读条目/范围条显示在各计划视图中。只有在你选择外部事件时，才会创建普通 Markdown 笔记。
- **限定样式作用域**：Diary 的 CSS 只作用于计划视图、设置面板和插件模态框，不会改变普通仓库内容样式。
- **本地提醒**：带有 `notify_minutes` 的笔记会在事件日期、Obsidian 打开时显示 Obsidian Notice。
- **计划器剪贴板**：桌面端可以复制、粘贴、删除和撤销粘贴选中的日期或条目。
- **键盘和可访问性**：日期单元格、条目、范围条、节假日徽标、计划器标签和月度列表行都支持键盘激活和可访问标签。
- **移动端优化**：独立控件使用44/48 px触控目标；模态框操作会随屏幕宽度重新排列；尺寸会兼顾安全区域和软键盘。月度网格还支持双指缩放、重置缩放和当日摘要面板。

## 安装

1. 从 [Releases](https://github.com/POBSIZ/obsidian-diary/releases) 下载最新版本。
2. 将 `main.js`、`manifest.json`、`styles.css` 复制到 `Vault/.obsidian/plugins/diary/`。
3. 在 Obsidian 中打开 **Settings → Community plugins**。
4. 如果 Restricted mode 已开启，只在可信仓库中关闭它，然后启用 **Diary**。
5. 从左侧 ribbon 图标或命令面板打开计划器。所有计划器 ribbon 图标都会在主工作区打开计划器。

## 快速开始

1. 运行 **Open monthly planner in sidebar** 打开侧边栏计划器，或运行 **Open monthly planner** 打开完整工作区标签。
2. 选择标题栏中的添加文件按钮，或选择一个日期单元格。
3. 选择 **Single date** 或 **日期范围**。
4. 输入文件夹、日期、文件名、颜色、待办状态、提醒时间和可选重复设置。
5. 选择 **创建**。Diary 会创建 Markdown 笔记，并在计划器中显示为条目或范围条。

创建出的笔记都是普通 Markdown 文件。即使禁用插件，它们也会留在仓库中。

## 打开和切换视图

Ribbon 图标：

- `calendar-range`：在主工作区打开年度计划器
- `calendar-days`：在主工作区打开月度网格计划器
- `list-ordered`：在主工作区打开月度列表

命令面板：

- `Open yearly planner`
- `Open monthly planner`
- `Open monthly planner in sidebar`
- `Open monthly list planner`
- `Open daily planner`
- `Open 3-day planner`

选择任意计划器标题栏中的重复图标，可以让同一个 leaf 按以下顺序循环。

```text
Yearly -> Monthly Grid -> Monthly List -> Daily -> 3 Days -> Yearly
```

使用上一项/下一项按钮切换年份或月份，使用日历图标回到当前年份或月份。选择年份或月份标签可以输入具体值。

## 右侧边栏计划器

当工作区准备好后，Diary 会在右侧边栏创建一个紧凑月度计划器。使用 **Open monthly planner in sidebar** 命令可以再次显示它。

在**设置 → Diary → 侧边栏默认视图**中，可选择年度、月历、月度列表、每日或 3 天。默认使用月历。此选项适用于新建侧边栏，更改设置也会立即切换当前侧边栏。重启时恢复上次的视图。功能区按钮的行为保持不变。

侧边栏计划器是辅助视图：

- 使用紧凑月度布局和当日摘要面板。
- 在桌面和移动设备上，从侧边栏的年度、月度网格或月度列表计划器创建或打开笔记时，文件会在主工作区的新标签页中打开。侧边栏计划器和已有的主工作区标签页会保留。
- 视图切换按钮可在年度、月度网格和月度列表之间切换。
- Diary 只保留一个计划器侧边 leaf，并清理旧版本遗留的右侧月度计划 leaf。

## 月度列表过滤器

月度列表有三个过滤器：

- **All**：显示选中月份的每一天。
- **With notes**：只显示包含单日笔记或范围笔记的日期。
- **Upcoming**：显示选中月份中今天及之后的日期。

当月度列表打开当前月份时，Diary 会滚动到今天所在行。当前月份按钮也会回到今天。

## 外部日历订阅源

使用 **Settings → Diary → 外部日历** 添加已发布的 `webcal://` URL 或 `https://` `.ics` URL。

- 订阅源 URL 保存在本地插件数据中，并可能随仓库同步。请把秘密 iCal URL 当作访问令牌处理。
- Diary 会拒绝本地或私有网络日历 URL。
- 你可以设置订阅源名称、颜色、是否包含描述、刷新间隔，以及在哪些计划界面显示。
- 新订阅源默认每 60 分钟自动刷新，并显示在年度、月度网格、月度列表和侧边栏视图中。
- 外部事件是只读计划叠加，以浅色虚线区分，不支持拖拽、计划器剪贴板、待办或颜色编辑。
- 选择外部事件会打开详情模态框，包含 **Create Markdown note**、**Refresh calendar**、**Copy details** 操作，并带有本地化的按下、加载和完成反馈。
- 从外部事件创建 Markdown 笔记时，Diary 会保存关联 frontmatter，并隐藏该事件的重复叠加。

## 创建笔记

### 单日笔记

选择日期单元格或添加文件按钮，然后使用 **Single date**。

- 新文件名使用日笔记默认创建格式，初始值为`YYYY-MM-DD.md`。
- 添加后缀可作为条目标题。例如：`2026-05-19-mobile-qa.md` -> `mobile-qa`
- 设置颜色会显示条目边框或移动端圆点。
- 启用 **Todo file** 可在条目上显示待办状态。
- 设置 **Reminder time** 会保存 `notify_minutes` frontmatter。
- 启用 **Repeat** 后，选择每日、每周、每月或每年以及1到999的间隔，即可每N天、周、月或年重复，并可设置日历基准和结束日期。

### 范围笔记

桌面端可拖过日期单元格来预填 **日期范围** 模态框。移动端可选择添加文件按钮，选择 **日期范围**，再手动输入开始和结束日期。

- 范围文件名的两个日期均使用日笔记创建格式，以`--`连接。初始值为`YYYY-MM-DD--YYYY-MM-DD.md`。
- 添加后缀可作为范围标题。例如：`2026-05-21--2026-05-24-family-trip.md` -> `family-trip`
- 创建范围笔记时会自动保存 `date_start` 和 `date_end`。
- 年度计划器使用竖向条和开始日期条目显示范围笔记。月度网格和列表使用范围条显示。
- 选择 **全天** 可将两个时间都留空；如需指定时间，请同时填写两者，以定义从 `date_start` + `start_time` 到 `date_end` + `end_time` 的连续区间。
- 单日和3日计划器将全天范围显示为跨日期的连续条。可将其拖到时间轴上分配时间，再拖动首日或末日边界来同时调整对应日期和时间。

### 计划笔记

使用每个计划器上方的计划笔记面板创建年度或月度计划笔记。

- 年度计划笔记：`{plannerFolder}/{year}.md`
- 月度计划笔记：`{plannerFolder}/{year}-{month}.md`
- 面板可折叠或展开，状态会保存在插件数据中。
- 桌面端和移动端使用独立状态：桌面端默认展开，移动端默认折叠。
- 如果计划笔记已存在，Diary 会显示预览和打开按钮。

## 编辑笔记

选择计划器中的条目或范围条，会打开文件选项模态框。

- 在 **Single date** 和 **Range** 之间切换
- 选择现有文件夹或输入自定义文件夹路径
- 编辑包含日期、范围和标题后缀的完整文件名
- 修改开始和结束日期；文件名会自动同步
- 修改条目颜色
- 修改待办/完成状态
- 修改提醒时间
- 预览文件
- 打开文件
- 删除文件

应用更改时，Diary 会移动或重命名 Markdown 文件。转换为范围笔记时会写入 `date_start` 和 `date_end`；切回单日笔记时会删除这两个字段。如果目标文件夹已有同名文件，操作会被阻止。

桌面端可将日期条目或范围条拖到其他日期来移动。范围笔记按开始日期移动，并保持相同持续时间。如果目标路径已存在，Diary 不会移动文件。

## 键盘和可访问性

- 在聚焦的日期单元格、计划条目、范围条、节假日徽标、月度列表行、年份标签或月份标签上按 `Enter` 或 `Space` 可激活。
- 计划器控件使用按钮角色、状态标签和 `aria-label` 文本。
- 创建/编辑模态框中的颜色预设按钮提供本地化 `aria-label` 和 `title`。
- 月度列表过滤器通过 `aria-selected` 暴露选中状态。
- 模态框验证信息会通过 polite live region 通知。

## 计划器剪贴板（桌面端）

在计划视图中，选择日期或条目时按住 macOS 的 `Cmd`，或 Windows/Linux 的 `Ctrl`。

Diary 会把复制的计划笔记保存在当前 Obsidian 会话的内部内存剪贴板中。它不会读取或写入系统剪贴板。

- `Cmd/Ctrl + click`：替换当前选择
- `Cmd/Ctrl + Shift + click`：添加到选择或从选择中移除
- `Cmd/Ctrl + C`：把选中的计划笔记复制到 Diary 内部剪贴板
- `Cmd/Ctrl + V`：粘贴到选中的目标日期
- `Cmd/Ctrl + Delete` 或 `Cmd/Ctrl + Backspace`：将选中的计划笔记移到废纸篓
- `Cmd/Ctrl + Z`：撤销上一次粘贴，将粘贴出的文件移到废纸篓

粘贴规则：

- 可以把一个复制的笔记粘贴到多个日期。
- 可以把多个复制的笔记粘贴到一个日期。
- Diary 会阻止多笔记到多日期的粘贴组合，以避免冲突含义不清。
- 如果文件已存在，Diary 会创建 `-copy` 或 `-copy2` 这样的唯一路径。

## 移动端使用

- 在月度网格中点击某一天，打开底部当日摘要面板。
- 使用摘要面板查看当天的单日笔记、范围笔记和节假日。
- 选择 **Create note** 为该日期创建新笔记。
- 在月度网格中使用双指缩放。
- 使用重置缩放按钮恢复网格缩放级别。
- Diary 会自动让内容和菜单避开 Obsidian 的标准或浮动底部导航。使用 **移动端底部间距** 设置额外最小间距，使用 **移动端单元格宽度** 调整年度单元格。

## 设置

| 设置 | 说明 |
| --- | --- |
| 语言 | 插件界面语言。默认：`en`。支持 `en`、`de`、`es`、`fr`、`ja`、`zh-CN`、`zh-TW`、`ko`。 |
| Planner folder | 新计划笔记和计划面板笔记的默认文件夹。扫描范围设置为计划文件夹时也会使用。默认：`Planner`。 |
| Planner note scan scope | 控制 Diary 在整个仓库中查找计划笔记，还是只在 **Planner folder** 及其子文件夹中查找。默认：`Entire vault`。 |
| Date formats | 识别多种格式，并为日、月、年笔记各选一个默认创建格式。 |
| 年度计划笔记路径 | 使用 `YYYY` 和 `[固定文字]` 的库相对 `.md` 路径，不可使用月或日标记。留空时，在 **Planner folder** 中使用年笔记默认创建格式。 |
| 月度计划笔记路径 | 使用 `YYYY`、`MM` 和 `[固定文字]` 的库相对 `.md` 路径，如 `Notes/YYYY-[M]MM.md`，不可使用日标记。留空时，在 **Planner folder** 中使用月笔记默认创建格式。 |
| 调色板 | 为颜色命名并关联笔记；支持修改颜色、归档和恢复、选择性关联现有颜色，以及解除或更改关联。 |
| 节假日颜色 | 为所有规划器的节假日标签、圆点和背景使用主题颜色、固定颜色或调色板项目。 |
| Show holidays | 开启或关闭节假日渲染。 |
| 节假日国家/地区 | 节假日显示国家/地区。支持 `KR`、`US`、`JP`、`CN`、`GB`、`DE`、`ES`、`FR`、`AU`、`CA`、`TW`、`None`。 |
| 显示的日历 | 为年度、月度网格、月度列表、当日摘要和侧边栏计划器选择一个内置备用日历或自定义日历配置。默认：`None`。 |
| 自定义日历 | 本地幻想/跑团日历配置，可定义月份长度、星期名称、epoch 映射、标签格式和简单闰日规则。 |
| 外部日历 | 可选 `webcal://` 或 `https://` `.ics` 订阅源，以只读叠加显示。每个订阅源都有启用状态、颜色、刷新间隔、描述开关和各视图可见性设置。 |
| 外部日历显示时区 | 使用设备时区或固定时区显示外部事件的日期和时间。全天事件及无时区信息的时间保留原值，Planner 笔记不会更改。 |
| 移动端底部间距 | 所有移动端计划器的最小底部间距。即使值较小，navbar 和 safe area 自动间距仍会应用。 |
| 移动端单元格宽度 | 移动端年度计划器的月份单元格宽度。`0` 使用默认值。 |
| 反馈与支持 | 打开用于反馈、错误报告和功能建议的公开 GitHub 表单。 |

Diary 还会在插件数据中保存仅用于界面的状态：计划笔记预览展开状态、移动端计划笔记预览展开状态，以及年度计划器展开月份单元格宽度。

## Frontmatter 参考

| Key | 说明 |
| --- | --- |
| `color` | 条目的固定颜色或关联颜色的备用值。可使用任何有效 CSS 颜色，例如 `#22c55e`、`red`、`rgb(34, 197, 94)`。旧版列表值使用第一个项目。 |
| `diary_color_id` | 调色板项目ID。当前关联颜色优先于备用`color`值。 |
| `diary_color_inherit` | 为true时，重复发生笔记跟随来源笔记的颜色。自行选择主题、固定或调色板颜色会解除继承。 |
| `todo` | 为 `true` 时显示为待办条目。 |
| `completed` | 当 `todo: true` 时显示完成状态。 |
| `start_time` | 可选开始时间，格式为 `HH:mm`。在范围笔记中，它是 `date_start` 的时间边界；两个时间须同时填写或同时留空。 |
| `end_time` | 可选结束时间，格式为 `HH:mm`。在范围笔记中，它是 `date_end` 的时间边界；不会触发提醒。 |
| `notify_minutes` | 事件日期从本地午夜开始计算的分钟数。接受 `0` 到 `1439`。上午 9:00 为 `540`。 |
| `date_start` | 范围笔记自动保存的开始日期。不论文件名格式如何，都使用 ISO 格式 `YYYY-MM-DD`。 |
| `date_end` | 范围笔记自动保存的结束日期。不论文件名格式如何，都使用 ISO 格式 `YYYY-MM-DD`。 |
| `title` | 无法从文件名推导标题时使用的显示标题。 |
| `recurrence_id` | 重复源和生成发生项共享的稳定系列 ID。 |
| `recurrence_role` | `source` 表示重复定义，`occurrence` 表示生成笔记。 |
| `recurrence_calendar` | 日历基准：`gregorian` 或支持的备用日历 ID。 |
| `recurrence_rule` | 保存频率和可选间隔，例如 `FREQ=WEEKLY;INTERVAL=2`。没有 `INTERVAL` 时表示1。 |
| `recurrence_anchor_date` | 作为系列开始的公历源日期。 |
| `recurrence_until_date` | 可选的包含式公历结束日期。 |
| `recurrence_anchor_year/month/day` | 用于备用日历匹配的基准日历日期字段。 |
| `recurrence_exdates` | 从系列中跳过的公历发生日期。 |
| `recurrence_source_path` | 生成发生项中保存的源笔记路径。 |
| `recurrence_occurrence_date` | 生成发生项代表的公历日期。 |
| `diary_external_calendar` | 从外部事件创建 Markdown 笔记时保存的外部日历订阅源 ID。 |
| `diary_external_event_uid` | 外部事件 UID。 |
| `diary_external_event_instance` | 外部事件实例键，通常是事件开始日期/时间。 |
| `diary_external_event_source` | 用于抑制重复叠加的稳定链接键。 |
| `diary_external_event_linked_at` | Diary 从外部事件创建 Markdown 笔记的 ISO 时间戳。 |

提醒不是系统级通知。Obsidian 打开时，Diary 大约每 15 秒检查一次，并在事件日期的匹配分钟内显示 Obsidian Notice。

重复发生项默认是虚拟日程。创建笔记时，Diary 会复用同一 `recurrence_id` 的已有发生项，并且不会覆盖普通笔记或其他系列。

重复事件和外部日历事件使用同一个笔记创建窗口，输入控件与**文件选项**一致。确认标题、日期、时间、颜色、提醒和待办状态后，选择**创建并打开**。展开**笔记正文**或**其他属性**可编辑复制的 Markdown 或 YAML。重复事件笔记会复制源笔记的正文和自定义属性，也可选择重置已勾选的任务。取消不会创建文件。更改仅应用于新笔记，源笔记和外部日历保持不变。

创建普通笔记、重复事件笔记或外部事件笔记时，选择**待办文件**即可显示**已完成**。新笔记默认为未完成。关闭再开启**待办文件**时，当前窗口会保留所选的完成状态；只有开启**待办文件**时才会保存完成状态。重置复制正文中已勾选的任务是独立选项。

## 文件名规则

Diary 默认扫描整个仓库中的 Markdown 文件，并显示符合已设置的日期识别格式的笔记。在设置中，你可以把扫描限制到 **Planner folder** 及其子文件夹。新建笔记默认放入配置的 **Planner folder**。

以下是初始默认格式的示例。添加日笔记识别格式 `YYYY-[M]MM-DD` 后，也会识别 `2026-M05-19.md` 和 `2026-M05-21--2026-M05-24-family-trip.md`。月、年笔记格式用于查找计划笔记。

单日：

```text
2026-05-19.md
2026-05-19-mobile-qa.md
2026-05-19-mobile QA.md
```

范围：

```text
2026-05-21--2026-05-24.md
2026-05-21--2026-05-24-family-trip.md
2026-05-21--2026-05-24-family trip.md
```

计划笔记：

```text
2026.md
2026-05.md
```

显示标题优先级：

1. 文件名后缀
2. Frontmatter `title`
3. 第一个 Markdown 标题
4. 文件 基本文件名

创建或编辑计划笔记标题时，可见标题中的空格会保留在文件名后缀中。Diary 不再把这些空格改成连字符。

## 开发

本仓库使用 npm。CI 矩阵当前验证 Node.js `20.x` 和 `22.x`；本地开发也可使用当前 LTS 版本。

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```

Lint：

```bash
npm run lint
```

设计文档检查：

```bash
npm run design:lint
```

Test：

```bash
npm test
```

## 发布

- 发布 workflow：`.github/workflows/release.yml`
- 发布资产：`main.js`、`manifest.json`、`styles.css`
- 使用 `npm version patch|minor|major --no-git-tag-version`，让 `package.json`、`package-lock.json`、`manifest.json` 和 `versions.json` 保持同步。
- GitHub release tag 必须与 `manifest.json` 的版本完全一致，不应带前缀 `v`。
- 本仓库通过 GitHub Actions 从带标签的源代码构建 `main.js`、`manifest.json`、`styles.css`，并将其作为独立的发布资产上传。

## 反馈与支持

- [提交反馈](https://github.com/POBSIZ/obsidian-diary/issues/new?template=订阅源back.yml)
- [报告错误](https://github.com/POBSIZ/obsidian-diary/issues/new?template=bug_report.yml)
- [建议功能](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feature_request.yml)

这些链接会打开公开的 GitHub Issue，并且需要 GitHub 帐户。请勿包含私密 Vault 内容、日历 URL、访问令牌或其他敏感信息。

## 隐私和网络

- 计划器功能只处理仓库内的本地 Markdown 文件。
- Diary 没有隐藏 telemetry 或 analytics。
- 节假日和日历叠加计算使用打包数据、浏览器提供的数据或本地保存的配置，不会为了计划渲染向外部服务发送仓库内容。
- 外部日历订阅源是可选的。Diary 只获取你添加的订阅源 URL，把事件缓存存入插件数据，并且只有在你选择 **Create Markdown note** 时才创建 Markdown 文件。
- 本地提醒只在 Obsidian 内处理，不会通过网络发送提醒数据。

## 故障排查

- 如果笔记在侧边栏计划器内打开，请将 Diary 更新到 **1.20.2 或更高版本**并重新加载 Obsidian。从侧边栏创建或打开笔记时，应在主工作区的新标签页中打开，并保留计划器。
- 如果插件缺失，请确认 `main.js`、`manifest.json` 和 `styles.css` 直接位于 `Vault/.obsidian/plugins/diary/`。
- 如果命令缺失，请确认 **Diary** 已在 **Settings → Community plugins** 中启用。
- 如果侧边栏计划器缺失，请运行 **Open monthly planner in sidebar**，或在启用插件后重新加载 Obsidian。
- 如果条目不出现，请确认笔记位于 **Planner note scan scope** 的扫描范围内、文件名符合已设置的日笔记识别格式，且未列入日期格式设置的歧义文件列表。
- 如果希望在自动避开的移动导航上方留出更多空间，请增加 **移动端底部间距**。
- 如果提醒没有出现，请确认 Obsidian 已打开、笔记日期是今天，且 `notify_minutes` 在 `0` 到 `1439` 之间。

## 赞助者

感谢所有支持 Diary 开发和维护的朋友。你可以查看[赞助者名单](../../README.md#sponsors)，或[通过 GitHub Sponsors 支持 Diary](https://github.com/sponsors/POBSIZ)。

是否列入名单由你选择。对于公开的 GitHub 赞助者，我们会列出姓名或用户名及个人资料链接，不限金额，也不区分一次性或定期赞助。除非你要求移除，赞助结束后仍会保留致谢。我们不会公布非公开赞助者的姓名，也同样感谢匿名支持。如果你希望更改显示名称或从名单中移除，请[发送反馈](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feedback.yml)。

## 许可证

参见 `LICENSE`。

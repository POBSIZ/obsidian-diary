# Diary (English)

Diary turns ordinary Markdown notes into planner views inside Obsidian. Use the yearly, monthly, daily, or 3-day view without moving your notes into a separate database or proprietary format.

Full documentation: [English](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/en/README.md) | [Deutsch](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/de/README.md) | [Español](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/es/README.md) | [Français](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/fr/README.md) | [日本語](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/ja/README.md) | [简体中文](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/zh-CN/README.md) | [繁體中文](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/zh-TW/README.md) | [한국어](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/ko/README.md)

## At a glance

| Item | Value |
| --- | --- |
| Plugin ID | `diary` |
| Current version | `1.29.0` |
| Minimum Obsidian version | `1.7.2` |
| Supported platforms | Desktop / mobile (`isDesktopOnly: false`) |
| Default language | `en` |
| Default planner folder | `Planner` |

## What's new

- `1.29.0`: Places yearly planner month-width controls beside month labels on mobile and compact layouts, and improves keyboard focus and expanded-state accessibility.
- `1.28.0`: Adds a Completed option when creating to-do notes, including recurring occurrences and external calendar events. New notes remain incomplete by default.
- `1.27.0`: Adds editable note creation for recurring and external calendar events, using the same form controls as File options. Recurring notes copy the source content and custom properties.
- `1.26.2`: Removes an unnecessary TypeScript assertion reported by Community source review; runtime behavior is unchanged.
- `1.26.1`: Speeds up planner rendering, reminders and recurring-event calculations, and reduces unnecessary work when saving settings.
- `1.26.0`: Adds a display time zone for external calendars, defaulting to the device time zone. Dates, details and timelines use the same zone, fixing early-morning events appearing on the previous UTC date.
- `1.25.0`: Adds a sidebar default view setting with yearly, monthly calendar, monthly list, daily and 3-day options. New sidebars use monthly calendar by default; restored sidebars keep their last view.
- `1.24.0`: Improves UI wording in all eight languages, translates custom calendar validation errors, fixes clipped settings labels on narrow screens, and localizes month–year headings.
- `1.23.1`: Preserves the first entry of legacy `color` lists for display and palette linking.
- `1.23.0`: Adds multiple recognized date formats with separate creation defaults, named linked colors and a configurable holiday color.
- `1.22.0`: Shows a fixed six-week monthly grid with adjacent-month dates, notes, events and holidays. Date selection and note creation use the actual selected date, including across year boundaries.
- `1.21.0`: Opens the monthly grid from its ribbon icon in the main workspace. Use **Open monthly planner in sidebar** for the sidebar.
- `1.20.2`: Fixes sidebar detection on mobile so creating or opening notes opens a new main workspace tab and preserves the sidebar planner.

For earlier changes, see the [Releases page](https://github.com/POBSIZ/obsidian-diary/releases). The [1.23.1 release record](../releases/1.23.1.md) covers migration, verification, and the follow-up for issues #4 and #5.

## Date formats and linked colors

In **Date formats**, add recognition formats separately for daily, monthly and yearly notes, then choose one **New note format** in each group. `YYYY-[M]MM-DD` creates `2026-M10-13.md`; `YYYY-[M]MM` creates `2026-M10.md`; `YYYY-[Year]` creates `2026-Year.md`. Supported tokens are `YYYY`, `MM` and `DD`, with literal text in brackets. Enter filename patterns without a folder path or `.md` extension.

Changing a default does not rename existing notes. Moving a note preserves its original format. Before creating a representative note, Diary checks recognized exact filenames in the selected folder; monthly and yearly notes use the folder resolved by their plan note path. When several notes match, you choose which to open. Names with conflicting date interpretations or token layouts are excluded from planner chips and listed in settings. After upgrading, daily creation stays `YYYY-MM-DD`; a valid former date-format setting is added only for recognition. Nonempty yearly/monthly path overrides take priority over their format defaults. Existing path templates keep their earlier interpretation until edited; new or edited templates accept `[literal text]`.

In **Color palette**, name colors, change their values, or archive and restore entries. A note can use the theme color, an independent fixed color, or a linked palette entry. Linked notes follow palette color changes without rewriting every file. Archive hides an entry from new selections and retains existing links and the last color. **Link existing colors** previews matching planner notes in the configured scan scope and changes only those you select. **Manage linked notes** reassigns selected notes or disconnects them while keeping their current color.

**Holiday color** supports theme, fixed and linked palette colors across planner views. Linked notes store `diary_color_id` and a fallback `color`; if the palette entry is unavailable, the fallback is used. `date_start` and `date_end` remain ISO dates.

## Screenshots

The screenshots use temporary demo notes for all-day, timed, range, todo, and plan entries. The narrow examples show the same views with limited horizontal space; the demo folder was removed after capture.

### Desktop

![Yearly planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/yearly-planner.png)

![Monthly grid planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/monthly-grid.png)

![Monthly list planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/monthly-list.png)

| Daily timeline | 3-day timeline |
| --- | --- |
| ![Daily timeline planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/daily-planner.png) | ![3-day timeline planner](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/three-day-planner.png) |

### Narrow layout

| Monthly grid | Monthly list |
| --- | --- |
| ![Narrow monthly grid](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/mobile-monthly-grid.png) | ![Narrow monthly list](https://github.com/POBSIZ/obsidian-diary/blob/main/docs/assets/screenshots/mobile-monthly-list.png) |

## Features

- **Yearly planner**: View date and range notes in a `12 months × 31 days` table. Expanded month-cell widths are restored after reloads.
- **Localized UI**: Switch Diary between English, German, Spanish, French, Japanese, Simplified Chinese, Traditional Chinese, and Korean.
- **Monthly grid planner**: Inspect one month in a large calendar grid with chips, range bars, holidays, calendar overlay labels, and external calendar overlays. The grid always shows six weeks (42 dates), including dates, notes, events and holidays from adjacent months. Adjacent dates use a muted background and show their month; selecting them uses their actual date.
- **Monthly list planner**: Review a busy month as a day-by-day list, with `All`, `With notes`, and `Upcoming` filters.
- **Daily planner**: Plan one day on a 24-hour timeline. The all-day section shows the event count, can be collapsed, and remembers its state. Multi-day ranges render as continuous all-day bars or datetime intervals; timed range boundaries can be resized across dates. Events shorter than 20 minutes use readable compact cards with time tooltips and collision-aware columns.
- **3-day planner**: Compare three consecutive days in parallel columns on one 24-hour timeline. Narrow screens use horizontal scrolling instead of compressing the day columns.
- **Direct view selector**: Switch directly among yearly, monthly grid, monthly list, daily, and 3-day views. On narrow screens it stays visible while secondary actions move into **More**.
- **Right sidebar planner**: Keep a compact monthly planner open in the right sidebar while notes remain open in the main workspace.
- **Plan note panel**: Create and preview yearly and monthly notes above the planner, initially named `YYYY.md` and `YYYY-MM.md`. Preview expanded/collapsed state is saved, with a separate mobile state that starts collapsed.
- **Date and range notes**: Display notes as planner chips based on single-date and date-range filenames. Diary scans the whole vault by default, or only the planner folder when configured.
- **Recurring events**: Repeat every N days, weeks, months, or years using a Gregorian or alternate-calendar basis. Occurrences remain virtual until selected and converted to Markdown notes.
- **Color, todo, and completion state**: Reflect `diary_color_id`, `color`, `todo`, and `completed` frontmatter in chip styling and labels.
- **Holiday overlays**: Show country-specific public holidays for the supported UI-language regions and select holiday badges to see their names.
- **Alternate calendar label**: Show one secondary date label at a time. Available calendars include Korean lunar, Chinese lunar, Dangi, Hebrew, Islamic, Persian, Indian national, Buddhist, Japanese era, Minguo, Coptic, and Ethiopic.
- **Custom calendar overlay**: Create local fantasy or campaign calendar profiles with custom months, weekdays, and simple leap rules. Diary shows the custom date as an overlay label. Note filenames follow the configured date formats; date values remain Gregorian.
- **External calendar overlays**: Add `webcal://` or `https://` `.ics` feeds, refresh them manually or on an interval, and show events as read-only chips/ranges in yearly, monthly grid, monthly list, side planner, and day summary surfaces. Select an external event only when you want to create a normal Markdown note for it.
- **Scoped styling**: Diary's CSS is limited to planner views, settings panels, and plugin modals so it does not restyle ordinary vault content.
- **Local reminders**: Notes with `notify_minutes` show an Obsidian Notice on the event date while Obsidian is open.
- **Planner clipboard**: On desktop, copy, paste, delete, and undo pasted planner notes from selected dates or chips.
- **Keyboard and accessibility support**: Date cells, chips, range bars, holiday badges, planner labels, and monthly list rows expose keyboard activation and accessible labels.
- **Mobile optimization**: Standalone controls use 44/48 px touch targets; modal actions reflow responsively; modal sizing respects safe areas and the software keyboard; the monthly grid also supports pinch zoom, reset zoom, and a day summary sheet.

## Install

1. Download the latest release from [Releases](https://github.com/POBSIZ/obsidian-diary/releases).
2. Copy `main.js`, `manifest.json`, and `styles.css` into `Vault/.obsidian/plugins/diary/`.
3. In Obsidian, open **Settings → Community plugins**.
4. If Restricted mode is enabled, turn it off only for vaults you trust, then enable **Diary**.
5. Open a planner from the left ribbon icons or the command palette. All planner ribbon icons open planners in the main workspace.

## Quick start

1. Run the **Open monthly planner in sidebar** command for the side planner, or **Open monthly planner** for a full workspace tab.
2. Select the add-file button in the header or select a date cell.
3. Choose **Single date** or **Range**.
4. Enter the folder, dates, filename, color, todo state, reminder time, and optional repeat settings.
5. Select **Create**. Diary creates a Markdown note and displays it as a chip or range bar in the planner.

Created notes are ordinary Markdown files. They remain in your vault even if the plugin is disabled.

## Open and switch views

Ribbon icons:

- `calendar-range`: open yearly planner in the main workspace
- `calendar-days`: open the monthly grid planner in the main workspace
- `list-ordered`: open monthly list planner in the main workspace

Command palette:

- `Open yearly planner`
- `Open monthly planner`
- `Open monthly planner in sidebar`
- `Open monthly list planner`
- `Open daily planner`
- `Open 3-day planner`

Select the view-cycle icon in any planner header to move the current leaf through this order.

```text
Yearly -> Monthly Grid -> Monthly List -> Daily -> 3 Days -> Yearly
```

Use previous/next buttons to move through years or months, and the calendar icon to return to the current year or month. Select the year or month label to type a specific value.

## Right sidebar planner

Diary creates one compact monthly planner in the right sidebar when the workspace is ready. Use **Open monthly planner in sidebar** to reveal it again.

In **Settings → Diary → Sidebar default view**, choose yearly, monthly calendar, monthly list, daily, or 3 days. The default is monthly calendar. The choice applies to new sidebar planners and immediately switches an existing sidebar when changed. Restarting restores the last view; ribbon buttons keep their existing behavior.

The sidebar works as a companion view:

- It uses the compact monthly layout and day summary sheet.
- On desktop and mobile, creating or opening a note from the yearly, monthly grid, or monthly list sidebar planner opens it in a new main workspace tab. The sidebar planner and existing main tabs remain available.
- The switch-layout button cycles the side leaf through yearly, monthly grid, and monthly list views.
- Diary keeps only one planner sidebar leaf and cleans up older right-sidebar monthly planner leaves from previous versions.

## Monthly list filters

The monthly list has three filters:

- **All**: show every day in the selected month.
- **With notes**: show only days with single-date notes or range notes.
- **Upcoming**: show today and future dates in the selected month.

When the monthly list opens on the current month, Diary scrolls today's row into view. The current-month button also returns to today.

## External calendar feeds

Use **Settings → Diary → External calendars** to add a published `webcal://` URL or an `https://` `.ics` URL.

- Feed URLs are stored in local plugin data and may sync with your vault, so treat secret iCal URLs like access tokens.
- Diary rejects local/private network calendar URLs.
- Choose the feed name, color, description inclusion, refresh interval, and which planner surfaces show it.
- New feeds default to a 60-minute auto refresh and visibility in yearly, monthly grid, monthly list, and sidebar surfaces; you can switch refresh to manual only or hide a feed from individual views.
- External events are read-only planner overlays with a separate dashed/ghost style. They do not support drag, clipboard, todo, or color-edit actions.
- Selecting an external event opens a details modal with **Create Markdown note**, **Refresh calendar**, and **Copy details** actions, with localized labels plus pressed/loading/completed feedback.
- When you create a Markdown note from an external event, Diary stores linking frontmatter and hides the duplicate overlay for that event.

## Create notes

### Single-date notes

Select a date cell or the add-file button, then use **Single date**.

- New filenames use the daily creation default, initially `YYYY-MM-DD.md`.
- Add a suffix to use it as the chip title. Example: `2026-05-19-mobile-qa.md` -> `mobile-qa`
- Set a color to display a chip border or mobile dot.
- Enable **To-do file** to show todo state on the chip.
- Set **Reminder time** to save `notify_minutes` frontmatter.
- Enable **Repeat**, choose **Daily**, **Weekly**, **Monthly**, or **Yearly**, enter an interval from 1 to 999, then choose a calendar basis and optional inclusive end date. This supports every N days, weeks, months, or years. Future occurrences appear as virtual planner items without creating files.

### Range notes

On desktop, drag across date cells to prefill a **Range** modal. On mobile, select the add-file button, choose **Range**, and enter the start and end dates manually.

- Range filenames use the daily creation format for both dates, joined by `--`. The initial default is `YYYY-MM-DD--YYYY-MM-DD.md`.
- Add a suffix to use it as the range title. Example: `2026-05-21--2026-05-24-family-trip.md` -> `family-trip`
- `date_start` and `date_end` frontmatter are saved automatically when the range note is created.
- The yearly planner shows range notes with vertical bars and a start-date chip. The monthly grid and list show them as range bars.
- Choose **All day** to keep both times empty, or enter both times to define one continuous interval from `date_start` + `start_time` through `date_end` + `end_time`.
- The daily and 3-day planners show all-day ranges as spanning bars. Drag an all-day range onto the timeline to assign times. Drag a timed range slice to move the whole interval across dates, or drag its first or last edge to change the corresponding date and time boundary.

### Plan notes

Use the plan note panel above each planner to create yearly or monthly planning notes.

- Initial yearly plan note path: `{plannerFolder}/{year}.md`
- Initial monthly plan note path: `{plannerFolder}/{year}-{month}.md`
- Leave a plan note path empty to use the corresponding monthly or yearly creation default in **Planner folder**. A nonempty **Yearly plan note path** or **Monthly plan note path** overrides that default with a vault-relative template, such as `Notes/Yearly/YYYY-[Year].md` or `Notes/Monthly/YYYY-[M]MM.md`. `YYYY` is the four-digit year; monthly paths also use the two-digit month `MM`. New or edited templates support `[literal text]`; existing templates retain their old interpretation until edited. The settings show the resolved path, and Diary creates nested folders when needed.
- The panel can be collapsed or expanded, and that state is saved in plugin data.
- Desktop and mobile keep separate panel state: desktop defaults expanded, while mobile defaults collapsed until you expand it.
- If the plan note already exists, Diary shows a preview and an open button.

## Edit notes

Select a chip or range bar in the planner to open the file options modal.

- Switch between **Single date** and **Range**
- Choose an existing folder or enter a custom folder path
- Edit the complete filename, including its date or range and title suffix
- Change the start and end dates; the filename stays synchronized
- Change the chip color
- Change todo / completed state
- Change reminder time
- Preview the file
- Open the file
- Delete the file

Applying the change moves or renames the Markdown file. Converting to a range writes `date_start` and `date_end`; converting back to a single date removes those range fields. Diary blocks the change if the destination already contains a file with the same name.

On desktop, drag a date chip or range bar to another date to move it. Range notes move by start date and keep the same duration. If the target path already exists, Diary does not move the file.

## Keyboard and accessibility

- Press `Enter` or `Space` on a focused date cell, planner chip, range bar, holiday badge, monthly list row, year label, or month label to activate it.
- Planner controls use button roles, state labels, and `aria-label` text for screen readers.
- Color preset buttons in create/edit modals expose localized `aria-label` and `title` text.
- Monthly list filters expose tab-style selected state with `aria-selected`.
- Modal validation messages are announced with polite live regions.

## Planner clipboard (desktop)

In a planner view, hold `Cmd` on macOS or `Ctrl` on Windows/Linux while selecting dates or chips.

Diary keeps copied planner notes in an internal in-memory clipboard for the current Obsidian session. It does not read from or write to the system clipboard.

- `Cmd/Ctrl + click`: replace the current selection.
- `Cmd/Ctrl + Shift + click`: add to or remove from the current selection.
- `Cmd/Ctrl + C`: copy selected planner notes to Diary's internal clipboard.
- `Cmd/Ctrl + V`: paste to selected target dates.
- `Cmd/Ctrl + Delete` or `Cmd/Ctrl + Backspace`: move selected planner notes to the trash.
- `Cmd/Ctrl + Z`: undo the last paste batch by moving pasted files to the trash.

Paste rules:

- You can paste one copied note to multiple dates.
- You can paste multiple copied notes to one date.
- Diary blocks many-notes-to-many-dates paste combinations to avoid ambiguous conflicts.
- If a file already exists, Diary creates a unique path such as `-copy` or `-copy2`.

## Mobile use

- Tap a date in the monthly grid to open the bottom day summary sheet.
- Use the summary sheet to review that day's single notes, range notes, and holidays.
- Select **Create note** to create a new note for that date.
- Use pinch zoom in the monthly grid.
- Use the reset zoom button to restore the monthly grid zoom level.
- Diary automatically keeps planner content and menus above standard or floating Obsidian bottom navigation. Use **Mobile bottom padding** as an additional minimum gap and **Mobile cell width** to adjust yearly cells.

## Settings

| Setting | Description |
| --- | --- |
| Language | Plugin UI language. Default: `en`. Supports `en`, `de`, `es`, `fr`, `ja`, `zh-CN`, `zh-TW`, and `ko`. |
| Planner folder | Default folder for new planner notes and plan notes unless a plan note path is set. Also used when scan scope is set to planner folder only. Default: `Planner`. |
| Week starts on | Sunday or Monday for the monthly grid. Default: Sunday. |
| Yearly plan note path | Optional vault-relative `.md` template with `YYYY` and `[literal text]`. Overrides the yearly creation default; empty uses that default in **Planner folder**. |
| Monthly plan note path | Optional vault-relative `.md` template with `YYYY`, `MM`, and `[literal text]`. Overrides the monthly creation default; empty uses that default in **Planner folder**. |
| Planner note scan scope | Controls whether Diary finds planner notes across the entire vault or only inside **Planner folder** and its subfolders. Default: `Entire vault`. |
| Date formats | Recognizes several filename formats and chooses one creation default separately for daily, monthly and yearly notes. |
| Color palette | Names and edits linked colors, archives or restores entries, and selectively links, reassigns or disconnects existing notes. |
| Holiday color | Uses the theme color, an independent fixed color or a linked palette entry across planner views. |
| Show holidays | Turns holiday rendering on or off. |
| Holiday country | Holiday country. Supports `KR`, `US`, `JP`, `CN`, `GB`, `DE`, `ES`, `FR`, `AU`, `CA`, `TW`, and `None`. |
| Calendar overlay | Selects one built-in alternate calendar or one custom calendar profile for yearly, monthly grid, monthly list, day summary, and sidebar planner views. Default: `None`. |
| Custom calendars | Local fantasy/campaign calendar profiles. Each profile can define month lengths, weekday names, an epoch mapping, a label format, and a simple leap rule. |
| External calendars | Opt-in `webcal://` or `https://` `.ics` feeds shown as read-only overlays. Each feed has an enabled state, color, refresh interval, description toggle, and per-view visibility settings. |
| External calendar time zone | Use the device time zone or a fixed zone for external event dates and times. All-day and floating times keep their original values; Planner notes are unchanged. |
| Mobile bottom padding | Minimum bottom padding for every mobile planner. Automatic navbar and safe-area clearance still applies when this value is smaller. |
| Mobile cell width | Month cell width for the mobile yearly planner. `0` uses the default. |
| Feedback and support | Opens public GitHub forms for feedback, bug reports, and feature suggestions. |

Diary also stores UI-only state in plugin data: plan note preview expansion, mobile plan note preview expansion, and expanded yearly month-cell widths.

## Frontmatter reference

| Key | Description |
| --- | --- |
| `color` | Fixed chip color or fallback for a linked color. Accepts valid CSS colors, such as `#22c55e`, `red`, or `rgb(34, 197, 94)`. Legacy lists use the first entry. |
| `diary_color_id` | Palette entry ID. The current linked color takes priority over the fallback `color` value. |
| `diary_color_inherit` | A recurring occurrence uses the source note color when true. Choosing its own theme, fixed or palette color removes inheritance. |
| `todo` | Shows the note as a todo chip when `true`. |
| `completed` | Shows completed state when `todo: true`. |
| `start_time` | Optional chip start time in `HH:mm` format. For a range note, this is the time boundary on `date_start`; range notes require both times or neither. |
| `end_time` | Optional chip end time in `HH:mm` format. For a range note, this is the time boundary on `date_end`; it does not schedule a reminder. |
| `notify_minutes` | Minutes from local midnight on the event date. Accepts `0` through `1439`. Example: 9:00 AM is `540`. |
| `date_start` | Start date automatically saved for range notes. |
| `date_end` | End date automatically saved for range notes. |
| `title` | Display title fallback when the title cannot be derived from the filename. |
| `recurrence_id` | Stable series ID shared by a repeat source and generated occurrences. |
| `recurrence_role` | `source` for the repeat definition, `occurrence` for generated notes. |
| `recurrence_calendar` | Calendar basis: `gregorian` or one of the supported alternate calendar IDs. |
| `recurrence_rule` | Frequency plus optional interval, such as `FREQ=WEEKLY;INTERVAL=2`. Existing rules without `INTERVAL` mean every 1 unit. |
| `recurrence_anchor_date` | Gregorian source date used as the start of the series. |
| `recurrence_until_date` | Optional inclusive Gregorian date after which no occurrences are created. |
| `recurrence_anchor_year/month/day` | Calendar-basis anchor fields used for alternate-calendar matching. |
| `recurrence_exdates` | Gregorian occurrence dates skipped from the series. |
| `recurrence_source_path` | Source note path stored on generated occurrences. |
| `recurrence_occurrence_date` | Gregorian date represented by a generated occurrence note. |
| `diary_external_calendar` | External calendar feed ID saved on a Markdown note created from an external event. |
| `diary_external_event_uid` | External event UID used to link the created note back to the feed event. |
| `diary_external_event_instance` | External event instance key, usually the event start date/time. |
| `diary_external_event_source` | Stable link key used for duplicate overlay suppression. |
| `diary_external_event_linked_at` | ISO timestamp for when Diary created the Markdown note from the external event. |

Reminders are not scheduled OS notifications. While Obsidian is open, Diary checks about every 15 seconds and shows an Obsidian Notice during the matching minute on the event date.

Recurring occurrences are virtual by default. Creating one from its planner modal is idempotent: if the occurrence already belongs to the same `recurrence_id`, Diary opens that note; if the target path is an ordinary note or another series, Diary leaves it untouched.

Recurring and external calendar events use the same note creation dialog, with the form controls used by **File options**. Review the title, dates, times, color, reminder and to-do state before selecting **Create and open**. Expand **Note content** or **Additional properties** to edit the copied Markdown or YAML. Recurring notes copy the source body and custom properties; **Reset checked tasks** is optional. Cancelling creates no file. Changes apply only to the new note; the source note and external calendar are unchanged.

Select **To-do file** to reveal **Completed** when creating a normal note, a recurring occurrence or a note from an external event. New notes are incomplete by default. Turning **To-do file** off and on again keeps the completion selection in the current dialog; completion is saved only when **To-do file** is on. Resetting checked tasks in the copied body is a separate choice.

## Filename rules

Diary scans Markdown files across the vault by default and displays notes whose filenames match a configured daily recognition format. The examples below use the initial ISO formats; monthly and yearly plan notes use their separate format groups. In settings, you can limit scanning to the configured **Planner folder** and its subfolders. Newly created notes go into the configured **Planner folder** by default.

Single date:

```text
2026-05-19.md
2026-05-19-mobile-qa.md
2026-05-19-mobile QA.md
```

Range:

```text
2026-05-21--2026-05-24.md
2026-05-21--2026-05-24-family-trip.md
2026-05-21--2026-05-24-family trip.md
```

Plan notes:

```text
2026.md
2026-05.md
```

Display title priority:

1. Filename suffix
2. Frontmatter `title`
3. First Markdown heading
4. File basename

When you create or edit planner note titles, spaces in the visible title are preserved in the filename suffix. Diary no longer rewrites those spaces to hyphens.

## Development

Use npm for this repository. The CI build matrix currently validates Node.js `20.x` and `22.x`; local development also works on the current LTS release. See the [development guide](../development.md) for date-format, color, testing, and release rules.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

Design document lint:

```bash
npm run design:lint
```

Regression and locale consistency checks:

```bash
npm test
```

## Release

- Release workflow: `.github/workflows/release.yml`
- Release assets: `main.js`, `manifest.json`, `styles.css`
- Use `npm version patch|minor|major --no-git-tag-version` so `package.json`, `package-lock.json`, `manifest.json`, and `versions.json` stay in sync.
- The GitHub release tag must exactly match the `manifest.json` version and should not have a leading `v`.
- This repository builds `main.js`, `manifest.json`, and `styles.css` from the tagged source in GitHub Actions and publishes them as individual release assets.

## Feedback and support

- [Share feedback](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feedback.yml)
- [Report a bug](https://github.com/POBSIZ/obsidian-diary/issues/new?template=bug_report.yml)
- [Suggest a feature](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feature_request.yml)

These links open public GitHub issues and require a GitHub account. Do not include private vault content, calendar URLs, access tokens, or other sensitive information.

## Privacy and network

- Planner features operate on local Markdown files inside the vault.
- Diary has no hidden telemetry or analytics.
- Holiday and calendar-overlay calculation use bundled, browser-provided, or locally saved profile data and do not send vault content to external services for planner rendering.
- External calendar feeds are opt-in. Diary fetches only the feed URL you add, stores fetched event cache in plugin data, and does not create Markdown files unless you select **Create Markdown note**.
- Local reminders are processed inside Obsidian and do not send reminder data over the network.

## Troubleshooting

- If notes open inside the sidebar planner, update Diary to **1.20.2 or later** and reload Obsidian. Creating or opening a sidebar note should open a new main workspace tab and keep the planner visible.
- If the plugin is missing, make sure `main.js`, `manifest.json`, and `styles.css` are directly inside `Vault/.obsidian/plugins/diary/`.
- If commands are missing, confirm that **Diary** is enabled in **Settings → Community plugins**.
- If the sidebar planner is missing, run **Open monthly planner in sidebar** or reload Obsidian after enabling the plugin.
- If chips do not appear, confirm that the filename matches a recognized daily format and is not listed as ambiguous in Date formats settings.
- If you want more space above the automatically cleared mobile navigation, increase **Mobile bottom padding**.
- If a reminder does not appear, confirm that Obsidian is open, the event date is today, and `notify_minutes` is within `0-1439`.

## Sponsors

Thank you to everyone who supports Diary's development and maintenance. [Meet our sponsors](../../README.md#sponsors) or [support Diary on GitHub Sponsors](https://github.com/sponsors/POBSIZ).

Recognition is optional. We list public GitHub sponsors by name or username with a profile link, regardless of amount or whether support is one-time or recurring. Credits remain after sponsorship ends unless you ask for removal. Private sponsors are not named, and anonymous support is equally appreciated. To change your display name or have your credit removed, [send feedback](https://github.com/POBSIZ/obsidian-diary/issues/new?template=feedback.yml).

## License

See `LICENSE`.

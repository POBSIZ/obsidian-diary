# Diary development and verification

Use npm with the committed `package-lock.json`. Keep generated `main.js` and `node_modules/` out of source commits; GitHub releases publish `main.js`, `manifest.json` and `styles.css` as separate assets. The [root README](../README.md) covers setup, and [the 1.23.1 release record](releases/1.23.1.md) records the date-format and color migration evidence.

The [1.24.0 release record](releases/1.24.0.md) covers multilingual copy, narrow-screen layout checks and Community distribution.

The [1.26.0 release record](releases/1.26.0.md) covers external-calendar time zones, regression and desktop verification, published asset hashes and completed Community distribution.

The [1.27.0 release record](releases/1.27.0.md) covers the shared recurring/external draft dialog and its published-build verification. The [1.28.0 release record](releases/1.28.0.md) covers completion selection across creation forms, published asset installation and completed Community distribution. The development checks below retain their original pre-publication build and environment details.

## Date filenames

Use [date-formats.ts](../src/utils/date-formats.ts) for filename parsing and generation across creation, movement, clipboard, recurrence, holiday drag and external-event note creation. Each note type has multiple recognized formats and one creation default. Operations on recognized notes preserve the detected format. Keep internal dates and range `date_start` / `date_end` values in Gregorian ISO form.

Validate real dates and both endpoints of ranges. Check the final filename after adding collision suffixes such as `-copy` or `-2`. Different date interpretations or token structures are ambiguous, even when they currently produce the same date.

Representative notes use exact recognized basenames. Daily lookup searches the selected folder; monthly and yearly lookup searches the resolved plan path's parent folder. Reuse an existing representative and offer a choice if several exist. A nonempty monthly/yearly full-path override takes priority over the creation default. Keep legacy path-template grammar until the template is edited.

## Linked colors

Use [planner-colors.ts](../src/utils/planner-colors.ts) to resolve theme, fixed and palette colors, and [planner-color-field.ts](../src/ui/planner-color-field.ts) for shared creation/editing controls. Stable `diary_color_id` values identify links; `color` stores a fallback snapshot. Palette changes update rendering without rewriting every linked note.

Preserve the first entry of legacy `color` lists, archived references, and explicit fixed colors equal to the theme color. Existing-color linking previews eligible notes within the planner scan scope, starts with nothing selected, and applies only to selected notes. Report partial failures.

Recurring occurrences inherit source colors through stable `recurrence_id` lookup after source renames. Detaching an occurrence snapshots its current effective color. Keep holiday colors consistent across all main and sidebar planner views, including compact dots, borders and tinted backgrounds; text follows readable theme colors.

## Creating notes from recurring and external events

New-note creation, File options, recurring occurrence drafts and external-event drafts share the form inputs, `PlannerTodoFields` and `PlannerScheduleFields` in [planner-form-fields.ts](../src/ui/planner-form-fields.ts). Recurring and external drafts use the same `PlannerNoteCreationModal` and `PlannerNoteFields`; File options uses the shared note fields as well. Keep field markup, date/time classes, mobile touch targets, all-day transitions and action-bar styling consistent; source-specific layout or control CSS must not replace these components. Markdown and YAML editors share the planner textarea styling. Common draft labels, loading states and validation messages live under `plannerNote.*` in every locale.

Creating a note for a virtual recurring occurrence opens a draft populated from the source note. The form edits this occurrence’s title, dates, times, color, reminder and to-do state. The copied Markdown body and additional YAML properties can be edited before creation. Keep these editors collapsed initially, retain the copied checklist state by default, and reset checked tasks only when the user selects that option. Cancelling the dialog must not create a note or modify the source.

External-event details retain the refresh and copy actions. **Create Markdown note** opens the same editable draft dialog used for recurring occurrences. Populate its dates and times through the shared external-calendar display-zone helpers, copy the event details into the body, and retain the source event identity in managed properties even when display dates are edited. Creating or editing the local note must not update the source feed. A linked note suppresses the matching external overlay without changing other instances.

Copy the source body and custom properties as a snapshot. Remove source repeat metadata before generating the occurrence’s own scheduling and series linkage; do not carry the source’s exception list into the occurrence. Preserve the original `recurrence_occurrence_date` even if the user moves the occurrence’s display dates, so the original virtual entry remains suppressed. New notes default to incomplete, including occurrences copied from a completed source. Selecting **To-do file** reveals **Completed** in every creation form, and selecting **Completed** saves `completed: true`. Turning off **To-do file** prevents a completed task state from being saved; turning it back on in the same dialog retains the completion selection. Checklist reset remains a separate choice. Existing occurrence notes are reused without overwriting their content, and unrelated files at the destination must never be overwritten. Source edits after creation do not replace an occurrence’s body or custom properties; inherited colors continue to follow the source.

Verify source content and nested custom properties, default and reset checklist states, fenced code blocks, moved and multi-day occurrences, source rename/removal, invalid YAML, protected fields and destination conflicts. For external events, verify all-day, floating and time-zone-converted drafts, edited dates with stable source identity, concurrent creation and duplicate overlay suppression. Check that cancellation leaves the vault unchanged and that creation from a sidebar planner opens the note through the shared main-workspace routing. If opening fails after creation succeeds, keep the saved file and offer an opening retry without creating or rewriting the note. Include narrow-screen checks for the content/property editors, long translated labels and inline validation errors in all supported locales.

### Development verification (2026-12-01)

The occurrence creation regressions cover draft-only preparation, exact body and nested YAML copying, edited occurrence dates, source changes, collisions, concurrent creation, checklist reset and opening retries. The complete test suite and production build passed. Lint passed in a clean copy of the current source; the original checkout contains preserved migration backups that the default lint command also traverses.

A development build based on version `1.26.2` was tested in the running Obsidian app: cancellation created no file; creation copied and edited content and nested properties; moving the date retained the original occurrence identity; task reset preserved fenced examples; a second request reused the saved note without overwriting it. Sidebar creation opened a new main-workspace tab while retaining the sidebar and existing tabs. Temporary notes/tabs were removed, runtime assets were restored, and settings fingerprints remained unchanged. This is development verification, not a published release.

Ego Lite checked the actual modal components, locale messages and plugin CSS with a mocked Obsidian host at 1280, 360 and 320 px across all eight locales. Expanded editors, validation messages, disabled actions and the fixed action bar fit without horizontal overflow or clipped buttons in all 24 combinations. This browser harness supplements native desktop verification; physical iOS/Android devices were not tested.

After consolidating the shared components, the complete tests and build passed again. Native checks covered normal note creation, File options saving times/reminders, and occurrence creation with separate times while preserving the source. The responsive checks were repeated for all 24 locale/width combinations; mobile checkbox labels and disclosure titles measured 44px, with no horizontal overflow or clipped actions. Runtime assets, settings and workspace were restored after the checks.

### Completion selection verification (2026-12-02)

The unreleased completion-selection changes passed lint, production build, the complete test suite and `git diff --check`. Regression tests verify selected completion, unchanged incomplete defaults, completion suppression when to-do is off, and preservation of the checkbox selection when to-do is turned back on. Completed recurring source notes still prepare incomplete occurrence drafts.

An unreleased development build based on version 1.27.0 was tested in the running desktop Obsidian app. Normal single-date, normal range, recurring and external-event creation saved `todo: true` and `completed: true` when selected; File options retained the saved completion state. At 320px with desktop Obsidian’s mobile styles, the visible completion label measured 44px and the form had no horizontal overflow. This is desktop style emulation, not physical mobile-device testing. Owned test notes and tabs were removed, the published runtime was restored, and settings plus the enabled-plugin list retained their SHA-256 fingerprints.

## Localized UI and text layout

Apply `multilingual-writing` when editing public documentation or UI copy. Preserve message keys, placeholders, numeric limits, conditions and accessibility meaning across all eight supported locales. Keep validation errors in locale messages and translate them at the UI boundary. Use the existing localized monthly display messages for month–year headings instead of concatenating a month label and year.

Check affected settings and dialogs in each supported locale at narrow widths. Include validation errors, disabled actions, selected dropdown values and long translated labels. Fix wrapping and container padding without removing conditions from the text. Keep layout changes scoped to Diary surfaces.

In Obsidian 1.14.4, Settings can open in a separate native window. Inspect the window that owns the settings elements (`app.setting.win` or the element's `.win`); a main-window screenshot does not prove the settings dialog renders correctly. Before inspecting a deferred workspace leaf, call the public `loadIfDeferred()` API and wait for its view to render. Cancel temporary forms through their actual Cancel action and confirm each dialog closes before opening the next locale.

## Verification

Run the repository gates before committing and pushing:

```bash
npm ci
npm run lint
npm run build
npm test
npm run design:lint
npm audit --omit=dev
git diff --check
```

`npm test` runs date-format, external-calendar time zone, linked-color, sidebar default-view and holiday dependency regressions, and checks locale message keys and placeholders. `npm run design:lint` validates [design.md](../design.md) with the pinned published CLI. Public documentation and UI strings must preserve the same behavior and conditions across the eight supported locales.

For behavior changes, verify the affected workflows in the running Obsidian plugin and record the loaded version. Record the emulation engine and viewport, and distinguish emulation from physical iOS/Android testing. Restore the original workspace and settings, and remove only owned test notes and tabs. For a release, check the published assets, completed Community review and public version, then install the downloaded assets and compare their hashes. Documentation-only follow-ups retain the existing plugin version and release tag; check the changed documents and links without rerunning unchanged code gates solely for prose edits.

If pre-existing untracked backup files interfere with lint, preserve them. A clean temporary copy of tracked source can provide release verification without a new branch or Git worktree when the user has ruled those out. Compare every copied source file with the staged release tree and record the tree and source commit; run the full gates without broad ignore rules. Do not treat a passing check from a different source tree as release evidence.

## Holiday merge dependency

The holiday parser’s `deepmerge` dependency is overridden with the pinned npm alias `npm:@stackline/deepmerge@1.1.0`. The original 4.3.1 package is affected by [CVE-2026-93753](https://github.com/advisories/GHSA-gcqx-w48m-w2h4), with no patched upstream release at verification on 2026-11-03. The [replacement’s compatibility contract](https://github.com/alexandroit/stackline-deepmerge/blob/main/docs/COMPATIBILITY.md) retains the `merge.all()` API used by the parser and blocks prototype poisoning.

The 1.25.0 release checks compared complete serialized holiday results before and after the override for KR, US, GB, DE, ES, FR, JP, CN and TW across 2024, 2026, 2027, 2028 and 2030; all 45 combinations matched. The permanent regression suite checks the prototype-poisoning case, merge behavior and nine country calendars. At that release's verification, the full audit reported 23 moderate development-only findings. The [1.26.0 closeout](releases/1.26.0.md#remaining-maintenance-and-closeout) reviewed 14 moderate affected development-dependency entries rooted in fast-uri, minimatch and the development Moment dependency. Runtime audit and Community dependency review passed with no vulnerable dependencies; tooling remediation remains separate maintenance.

## External calendar display time zone

`externalCalendarTimeZone` defaults to `device`; saved IANA zones are validated with `Intl.DateTimeFormat` and invalid or missing values fall back to the device. The display preference is attached only to rendered external event copies, never to source timestamps or instance IDs. Date grouping, range filtering, details, note creation and daily/3-day timeline placement share the same conversion. All-day dates, floating times and existing Planner notes retain their original values. IANA zone offsets follow daylight saving rules. Recurrence expansion retains its source date basis so exception dates and linked event identities stay stable.

When changing these paths, use [the shared time-zone conversion](../src/utils/external-calendar-timezone.ts) and [external-event date/time helpers](../src/utils/external-calendars.ts). Do not derive a timed event's display date by slicing a UTC timestamp. Run the external-calendar, settings persistence and note-creation regressions, then verify that a device/fixed-zone switch changes date grouping and time placement together. Source timestamps and recurrence identity must remain stable.

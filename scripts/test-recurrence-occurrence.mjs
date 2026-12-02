import assert from "node:assert/strict";
import { load } from "js-yaml";
import { loadPlannerApi } from "./lib/planner-test-host.mjs";

// eslint-disable-next-line obsidianmd/no-global-this -- Offline recurrence fixtures use validated hexadecimal colors.
global.window = { document: {} };
const api = await loadPlannerApi(process.cwd(), `export * from './src/utils/recurrence';`);

function host({ indexed = true, emptyCache = false } = {}) {
	const files = new Map(), contents = new Map(), metadata = new Map();
	let writes = 0;
	function parse(content) { return load(content.match(/^---\n([\s\S]*?)^---(?:\n|$)/m)?.[1] ?? "") ?? {}; }
	function add(path, frontmatter, body = "# Original\n", raw) {
		const file = new api.TFile(path);
		file.parent = { path: path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "" };
		files.set(path, file);
		contents.set(path, raw ?? `${api.serializeYamlFrontmatter(frontmatter, true)}\n${body}`);
		metadata.set(file, structuredClone(frontmatter));
		return file;
	}
	const app = {
		vault: {
			getAbstractFileByPath: (path) => files.get(path) ?? null,
			getMarkdownFiles: () => [...files.values()],
			read: async (file) => { assert.ok(contents.has(file.path)); return contents.get(file.path); },
			create: async (path, content) => {
				assert.equal(files.has(path), false, "a collision must never overwrite a note");
				writes++;
				const file = add(path, parse(content), "", content);
				if (!indexed) metadata.delete(file);
				return file;
			},
		},
		metadataCache: { getFileCache: (file) => metadata.has(file) ? { frontmatter: metadata.get(file) } : emptyCache ? { frontmatter: {} } : null },
	};
	function source(path = "Planner/2026-12-01-Weekly.md", fields = {}, body) {
		return add(path, {
			...api.buildRecurrenceSourceFrontmatter({ enabled: true, calendar: "gregorian", rule: "FREQ=WEEKLY" }, "2026-12-01", "series-1"),
			...fields,
		}, body);
	}
	return { app, add, source, files, contents, metadata, parse, writes: () => writes };
}
function args(h, source, occurrenceDate = "2026-12-08") { return { app: h.app, sourcePath: source.path, occurrenceDate, plannerFiles: [source] }; }
function body(h, file) { return h.contents.get(file.path).replace(/^---\n[\s\S]*?^---\n/m, ""); }

const h = host();
const sourceBody = "\n# Meeting notes\n\n- [x] Previous checklist item\n- [ ] Next checklist item\n\n[[Reference|Display]]\n![[image.png]]\n";
const custom = { tags: ["work", "weekly"], custom: { members: ["Kim", "Lee"], count: 0, enabled: false }, empty: "", missing: null, "label: quoted": "value\nline" };
const source = h.source(undefined, {
	...custom, todo: true, completed: true, start_time: "9:00", end_time: "10:00", notify_minutes: 0, color: "#123456",
	recurrence_exdates: ["2026-12-15"], recurrence_until_date: "2027-01-31",
	diary_external_calendar: "original-calendar", diary_external_event_uid: "original-uid",
	diary_external_event_instance: "original-instance", diary_external_event_source: "original-calendar|original-uid|original-instance",
}, sourceBody);
const sourceOriginal = h.contents.get(source.path);
const draft = await api.prepareRecurrenceOccurrence(args(h, source));
assert.equal(h.writes(), 0, "preparation and cancellation have no vault mutations");
assert.equal(draft.body, sourceBody, "body, checked tasks, links, embeds and whitespace survive preparation exactly");
assert.equal(draft.frontmatter.completed, false);
assert.equal(draft.frontmatter.recurrence_exdates, undefined);
assert.equal(draft.frontmatter.recurrence_until_date, undefined);
assert.equal(draft.frontmatter.diary_color_inherit, true);
assert.equal(draft.frontmatter.diary_external_event_source, undefined, "future repeat occurrences never inherit an imported source event's identity");
assert.equal(draft.frontmatter.diary_external_calendar, undefined);
assert.deepEqual(draft.frontmatter.custom, custom.custom);
draft.frontmatter.custom.members.push("Park");
assert.deepEqual(h.metadata.get(source).custom, custom.custom, "nested draft edits cannot mutate source metadata");
draft.title = "Adjusted meeting";
draft.startDate = "2026-12-09";
draft.endDate = "2026-12-10";
draft.frontmatter.recurrence_id = "forged";
draft.frontmatter.recurrence_role = "source";
draft.frontmatter.recurrence_exdates = ["2026-12-22"];
draft.frontmatter.completed = true;
draft.frontmatter.position = { start: 0 };
draft.frontmatter.diary_external_event_source = "forged-calendar|forged-uid|forged-instance";
draft.body += "\nFor this occurrence only.\n";
const created = await api.createRecurrenceOccurrenceFile({ ...args(h, source), draft });
assert.equal(created.path, "Planner/2026-12-09--2026-12-10-Adjusted meeting.md");
const createdFm = h.parse(h.contents.get(created.path));
assert.equal(createdFm.recurrence_occurrence_date, "2026-12-08", "moved dates retain original occurrence identity");
assert.equal(createdFm.recurrence_id, "series-1");
assert.equal(createdFm.recurrence_role, "occurrence");
assert.equal(createdFm.recurrence_exdates, undefined);
assert.equal(createdFm.position, undefined);
assert.equal(createdFm.diary_external_event_source, undefined, "commit also removes forged or stale external linkage properties");
assert.equal(createdFm.diary_external_event_uid, undefined);
assert.equal(createdFm.completed, true, "an explicit completed selection is saved for a to-do occurrence");
assert.equal(createdFm.start_time, "09:00", "legacy H:mm source values normalize without rejection");
assert.equal(createdFm.notify_minutes, 0, "midnight reminder survives");
assert.equal(createdFm.empty, "");
assert.equal(createdFm.missing, null);
assert.equal(createdFm["label: quoted"], "value\nline");
assert.deepEqual(createdFm.custom.members, ["Kim", "Lee", "Park"]);
assert.equal(body(h, created), draft.body);
assert.equal(h.contents.get(source.path), sourceOriginal, "creation never modifies its source");
const createdOriginal = h.contents.get(created.path);
draft.body = "Do not overwrite the existing occurrence";
assert.equal(await api.createRecurrenceOccurrenceFile({ ...args(h, source), plannerFiles: [], draft }), created, "fresh vault inventory finds occurrences outside a stale planner snapshot");
assert.equal(h.contents.get(created.path), createdOriginal);

for (const [todo, completed, expected] of [
	[true, true, true], [true, false, false], [false, true, false], [false, false, false],
	[undefined, true, false], ["true", true, false], [true, "true", false],
]) {
	const selected = host();
	const selectedSource = selected.source(undefined, { todo: true, completed: true });
	const selectedDraft = await api.prepareRecurrenceOccurrence(args(selected, selectedSource));
	assert.equal(selectedDraft.frontmatter.completed, false, "a completed source starts each new occurrence incomplete");
	selectedDraft.frontmatter.todo = todo;
	selectedDraft.frontmatter.completed = completed;
	const selectedFile = await api.createRecurrenceOccurrenceFile({ ...args(selected, selectedSource), draft: selectedDraft });
	assert.equal(selected.parse(selected.contents.get(selectedFile.path)).completed, expected, "only a selected to-do with a boolean completed selection is saved as completed");
}
{
	const direct = host();
	const completedSource = direct.source(undefined, { todo: true, completed: true });
	const directFile = await api.createRecurrenceOccurrenceFile(args(direct, completedSource));
	assert.equal(direct.parse(direct.contents.get(directFile.path)).completed, false, "creation without a reviewed selection keeps the incomplete default");
}

for (const emptyCache of [false, true]) {
	const concurrent = host({ indexed: false, emptyCache });
	const concurrentSource = concurrent.source();
	const concurrentDraft = await api.prepareRecurrenceOccurrence(args(concurrent, concurrentSource));
	const [a, b] = await Promise.all([
		api.createRecurrenceOccurrenceFile({ ...args(concurrent, concurrentSource), draft: concurrentDraft }),
		api.createRecurrenceOccurrenceFile({ ...args(concurrent, concurrentSource), draft: { ...concurrentDraft, title: "Other title" } }),
	]);
	assert.equal(a, b, "concurrent submissions share one creation");
	assert.equal(concurrent.writes(), 1);
	assert.equal(await api.createRecurrenceOccurrenceFile({ ...args(concurrent, concurrentSource), draft: { ...concurrentDraft, title: "Third title" } }), a, "an unindexed new occurrence cannot be duplicated under another title");
	await api.createRecurrenceOccurrenceFile(args(concurrent, concurrentSource, "2026-12-15"));
	assert.equal(await api.createRecurrenceOccurrenceFile({ ...args(concurrent, concurrentSource), draft: { ...concurrentDraft, title: "Fourth title" } }), a, "creating another occurrence keeps the first raw fallback through null and empty metadata caches");
	assert.equal(concurrent.writes(), 2);
}

const stale = host(), staleSource = stale.source();
const staleDraft = await api.prepareRecurrenceOccurrence(args(stale, staleSource));
const staleFm = { ...stale.metadata.get(staleSource), recurrence_exdates: ["2026-12-08"] };
stale.contents.set(staleSource.path, `${api.serializeYamlFrontmatter(staleFm)}\nUpdated source body`);
await assert.rejects(api.createRecurrenceOccurrenceFile({ ...args(stale, staleSource), draft: staleDraft }), /changed/i, "commit revalidates raw source rules even while metadata cache is stale");
assert.equal(stale.writes(), 0);
stale.contents.set(staleSource.path, `${api.serializeYamlFrontmatter({ ...staleFm, recurrence_id: "replacement", recurrence_exdates: [] })}\nReplacement source`);
await assert.rejects(api.createRecurrenceOccurrenceFile({ ...args(stale, staleSource), draft: staleDraft }), /changed/i);
assert.equal(stale.writes(), 0);

const conflict = host(), conflictSource = conflict.source();
conflict.add("Planner/2026-12-08-Weekly.md", {}, "Unrelated note");
await assert.rejects(api.createRecurrenceOccurrenceFile(args(conflict, conflictSource)), /already exists/i);
assert.equal(conflict.writes(), 0);
assert.equal(body(conflict, conflict.files.get("Planner/2026-12-08-Weekly.md")), "Unrelated note");
assert.equal(await api.createRecurrenceOccurrenceFile(args(conflict, conflictSource, "2026-12-01")), conflictSource, "source anchor already has a note");

const invalid = host(), invalidSource = invalid.source();
const valid = await api.prepareRecurrenceOccurrence(args(invalid, invalidSource));
for (const change of [
	{ title: "../Escape" }, { title: "" }, { startDate: "2026-02-30" }, { endDate: "2026-12-07" },
	{ frontmatter: { start_time: "25:00" } }, { frontmatter: { end_time: "10:00" } },
	{ frontmatter: { start_time: "10:00", end_time: "09:00" } },
	{ endDate: "2026-12-09", frontmatter: { start_time: "10:00" } },
	{ frontmatter: { notify_minutes: -1 } }, { frontmatter: { notify_minutes: 1440 } },
]) {
	await assert.rejects(api.createRecurrenceOccurrenceFile({ ...args(invalid, invalidSource), draft: { ...valid, ...change } }));
}
assert.equal(invalid.writes(), 0, "invalid draft values leave the vault untouched");
const allDay = await api.createRecurrenceOccurrenceFile({ ...args(invalid, invalidSource), draft: { ...valid, frontmatter: { all_day: true, start_time: "09:00", end_time: "10:00" } } });
assert.equal(invalid.metadata.get(allDay).start_time, undefined);
assert.equal(invalid.metadata.get(allDay).end_time, undefined);

api.configureDateFormats({ ...api.DEFAULT_DATE_FORMATS, daily: { formats: [{ id: "dot", format: "YYYY.MM.DD" }, { id: "iso", format: "YYYY-MM-DD" }], defaultFormatId: "iso" } });
const ranges = host();
const rangeSource = ranges.source("Planner/2026.12.01--2026.12.03-Travel.md");
const rangeDraft = await api.prepareRecurrenceOccurrence(args(ranges, rangeSource, "2026-12-29"));
assert.equal(rangeDraft.endDate, "2026-12-31", "all inclusive source dates survive materialization");
rangeDraft.startDate = "2027-12-31";
rangeDraft.endDate = "2028-01-02";
const rangeFile = await api.createRecurrenceOccurrenceFile({ ...args(ranges, rangeSource, "2026-12-29"), draft: rangeDraft });
assert.equal(rangeFile.path, "Planner/2027.12.31--2028.01.02-Travel.md", "edited ranges retain source filename format across years");
api.configureDateFormats(api.DEFAULT_DATE_FORMATS);
const leap = host();
const leapSource = leap.source("Planner/2024-02-27--2024-02-29-Trip.md", { recurrence_anchor_date: "2024-02-27", recurrence_anchor_year: 2024, recurrence_anchor_month: 2, recurrence_anchor_day: 27 });
assert.equal((await api.prepareRecurrenceOccurrence(args(leap, leapSource, "2024-03-05"))).endDate, "2024-03-07");

const yaml = host();
const yamlSource = yaml.source();
yaml.contents.set(yamlSource.path, `---
recurrence_role: source
recurrence_id: series-1
recurrence_rule: FREQ=WEEKLY
recurrence_anchor_date: "2026-12-01"
custom_date: 2026-12-08
infinity: .inf
nested: &shared
  message: |-
    first line
    second line
alias: *shared
---
# Body
`);
const yamlDraft = await api.prepareRecurrenceOccurrence(args(yaml, yamlSource));
const yamlFile = await api.createRecurrenceOccurrenceFile({ ...args(yaml, yamlSource), draft: yamlDraft });
const yamlResult = yaml.parse(yaml.contents.get(yamlFile.path));
assert.equal(yamlResult.custom_date.getTime(), new Date("2026-12-08T00:00:00Z").getTime(), "YAML timestamps retain their value instead of becoming JSON strings");
assert.equal(yamlResult.infinity, Infinity);
assert.deepEqual(yamlResult.alias, { message: "first line\nsecond line" });
assert.equal(yamlResult.alias, yamlResult.nested, "YAML aliases preserve their shared value");

const snapshot = host(), snapshotSource = snapshot.source(undefined, {}, "# Captured body\n");
const snapshotDraft = await api.prepareRecurrenceOccurrence(args(snapshot, snapshotSource));
snapshot.contents.set(snapshotSource.path, `${api.serializeYamlFrontmatter(snapshot.metadata.get(snapshotSource))}\n# Later source body\n`);
const snapshotFile = await api.createRecurrenceOccurrenceFile({ ...args(snapshot, snapshotSource), draft: snapshotDraft });
assert.equal(body(snapshot, snapshotFile), "# Captured body\n", "saving the modal uses its reviewed body snapshot");

const tasks = "- [x] done\r\n- [X] also done\r\n  - [x] nested\r\n> - [x] quote task\r\n1. [x] ordered\r\n- [-] custom state\r\nInline [x] stays\r\n```md\r\n- [x] code\r\n```\r\n~~~\r\n- [X] more code\r\n~~~\r\n- [x] after fence\r\n";
const reset = api.resetRecurrenceChecklist(tasks);
assert.match(reset, /^- \[ \] done\r\n- \[ \] also done\r\n {2}- \[ \] nested\r\n> - \[ \] quote task\r\n1\. \[ \] ordered/);
assert.match(reset, /```md\r\n- \[x\] code\r\n```/);
assert.match(reset, /~~~\r\n- \[X\] more code\r\n~~~/);
assert.match(reset, /- \[-\] custom state\r\nInline \[x\] stays/);
assert.match(reset, /- \[ \] after fence\r\n$/);
assert.equal(api.resetRecurrenceChecklist("  - parent\n    ```md\n    - [x] nested code\n    ```\n  - [x] nested task\n"), "  - parent\n    ```md\n    - [x] nested code\n    ```\n  - [ ] nested task\n");
for (const key of ["title", "completed", "recurrence_id", "recurrence_custom", "color", "position"]) assert.equal(api.isRecurrenceManagedProperty(key), true);
for (const key of ["tags", "location", "custom"]) assert.equal(api.isRecurrenceManagedProperty(key), false);

console.log("Recurrence occurrence regressions passed: no-write drafts, exact body and nested property copies, per-occurrence edits, identity protection, collision/duplicate/concurrency safety, stale-source validation, dates, legacy times, ranges, all-day times and optional task reset.");

import assert from "node:assert/strict";
import { load, dump } from "js-yaml";
import { loadPlannerApi } from "./lib/planner-test-host.mjs";

const api = await loadPlannerApi(process.cwd(), `
export * from './src/utils/external-event-note';
export { createExternalEventFile } from './src/views/yearly-planner/file-operations';`);

function host({ indexed = true, emptyCache = false } = {}) {
	const files = new Map(), contents = new Map(), metadata = new Map();
	let writes = 0, folderWrites = 0;
	const parse = (raw) => load(raw.match(/^---\n([\s\S]*?)^---(?:\n|$)/m)?.[1] ?? "") ?? {};
	function add(path, fields, body = "", raw) {
		const file = new api.TFile(path);
		files.set(path, file);
		contents.set(path, raw ?? `---\n${dump(fields)}---\n${body}`);
		metadata.set(file, structuredClone(fields));
		return file;
	}
	const app = {
		vault: {
			getAbstractFileByPath: (path) => files.get(path) ?? null,
			getMarkdownFiles: () => [...files.values()].filter((file) => file instanceof api.TFile),
			read: async (file) => contents.get(file.path),
			createFolder: async (path) => {
				await Promise.resolve();
				assert.equal(files.has(path), false, "folder creation race is handled");
				files.set(path, { path }); folderWrites++;
			},
			create: async (path, content) => {
				await Promise.resolve();
				assert.equal(files.has(path), false, "a collision never overwrites a note");
				writes++;
				const file = add(path, parse(content), "", content);
				if (!indexed) metadata.delete(file);
				return file;
			},
		},
		metadataCache: { getFileCache: (file) => metadata.has(file) ? { frontmatter: metadata.get(file) } : emptyCache ? { frontmatter: {} } : null },
	};
	return { app, add, files, contents, metadata, parse, writes: () => writes, folderWrites: () => folderWrites };
}

const event = {
	id: "flight", calendarId: "travel", uid: "flight-LJ731", instanceId: "2026-11-10T23:40:00.000Z",
	title: "Flight LJ731", start: "2026-11-10T23:40:00.000Z", end: "2026-11-11T01:10:00.000Z",
	allDay: false, displayTimeZone: "Asia/Seoul", categories: ["travel"], color: "#123456",
	location: "Busan → Nagoya", descriptionText: "- [x] Check in\n- [ ] Passport\n[[Trip|Travel notes]]",
};
const args = (h, source = event) => ({ app: h.app, folder: "Planner", event: source, calendarName: "Travel", locale: "en" });
const frontmatter = (h, file) => h.parse(h.contents.get(file.path));

const h = host();
const sourceSnapshot = structuredClone(event);
const draft = await api.prepareExternalEventNote(args(h));
assert.equal(h.writes(), 0, "preparation and cancellation never create a note");
assert.equal(h.folderWrites(), 0, "preparation never creates a folder");
assert.equal(draft.startDate, "2026-11-11");
assert.equal(draft.endDate, "2026-11-11");
assert.equal(draft.frontmatter.start_time, "08:40");
assert.equal(draft.frontmatter.end_time, "10:10");
assert.equal(draft.frontmatter.color, event.color);
assert.equal(draft.frontmatter.diary_color_inherit, undefined, "external colors are fixed snapshots");
assert.equal(draft.frontmatter.completed, false, "external event copies begin incomplete");
assert.equal(draft.sourceKey, "travel|flight-LJ731|2026-11-10T23:40:00.000Z");
assert.match(draft.body, /# Flight LJ731/);
assert.match(draft.body, /Source calendar: Travel/);
assert.match(draft.body, /Date: 2026-11-11/);
assert.match(draft.body, /Time: 08:40/);
assert.match(draft.body, /Location: Busan → Nagoya/);
assert.ok(draft.body.endsWith(`${event.descriptionText}\n`), "source description retains its tasks and links");

draft.title = "Adjusted flight";
draft.startDate = "2026-11-12";
draft.endDate = "2026-11-13";
draft.frontmatter = {
	...draft.frontmatter, start_time: "9:00", end_time: "10:00", notify_minutes: "0", completed: true,
	diary_external_calendar: "forged", diary_external_event_uid: "forged", diary_external_event_instance: "forged",
	diary_external_event_source: "forged", diary_external_event_linked_at: "old", diary_external_custom: "not allowed",
	recurrence_role: "source", recurrence_id: "forged", position: { start: 0 }, date_start: "1900-01-01", date_end: "1900-01-02",
	tags: ["trip"], custom: { members: ["Kim"], enabled: false, count: 0, empty: "", missing: null }, "label: quoted": "value\nline",
};
draft.body += "\nLocal itinerary.\n";
const created = await api.createExternalEventNote({ ...args(h), draft });
assert.equal(created.path, "Planner/2026-11-12--2026-11-13-Adjusted flight.md");
const fields = frontmatter(h, created);
assert.equal(fields.diary_external_calendar, event.calendarId);
assert.equal(fields.diary_external_event_uid, event.uid);
assert.equal(fields.diary_external_event_instance, event.instanceId);
assert.equal(fields.diary_external_event_source, draft.sourceKey, "edited local dates retain the original event identity");
assert.notEqual(fields.diary_external_event_linked_at, "old");
assert.equal(fields.diary_external_custom, undefined);
assert.equal(fields.recurrence_id, undefined);
assert.equal(fields.recurrence_role, undefined);
assert.equal(fields.position, undefined);
assert.equal(fields.date_start, "2026-11-12");
assert.equal(fields.date_end, "2026-11-13");
assert.equal(fields.completed, false, "a completed selection is normalized off when the draft is not a to-do");
assert.equal(fields.start_time, "09:00");
assert.equal(fields.notify_minutes, 0, "midnight reminders survive normalization");
assert.deepEqual(fields.custom, draft.frontmatter.custom, "nested custom YAML round trips");
assert.equal(fields["label: quoted"], "value\nline");
assert.equal(h.contents.get(created.path).replace(/^---\n[\s\S]*?^---\n/m, ""), draft.body);
assert.deepEqual(event, sourceSnapshot, "editing and creating a note never mutates the source feed event");
const original = h.contents.get(created.path);
assert.equal(await api.createExternalEventNote({ ...args(h), draft: { ...draft, title: "Another title", startDate: "2027-01-01", endDate: "2027-01-01", body: "Do not overwrite" } }), created);
assert.equal(h.contents.get(created.path), original, "repeated creation reopens the linked note without overwriting it");
assert.equal(h.writes(), 1);

for (const [todo, completed, expected] of [
	[true, true, true], [true, false, false], [false, true, false], [false, false, false],
	[undefined, true, false], ["true", true, false], [true, "true", false],
]) {
	const selected = host();
	const selectedDraft = await api.prepareExternalEventNote(args(selected));
	selectedDraft.frontmatter.todo = todo;
	selectedDraft.frontmatter.completed = completed;
	const selectedFile = await api.createExternalEventNote({ ...args(selected), draft: selectedDraft });
	assert.equal(frontmatter(selected, selectedFile).completed, expected, "external notes save completion only for a selected to-do and boolean completed selection");
}

const moved = host();
const existing = moved.add("Other/2026-12-20-Renamed.md", { diary_external_event_source: draft.sourceKey }, "Existing local edits");
assert.equal(await api.createExternalEventNote(args(moved)), existing, "fresh vault inventory finds a moved linked note outside Planner");
assert.equal(moved.writes(), 0);

const concurrent = host({ indexed: false, emptyCache: true });
const concurrentDraft = await api.prepareExternalEventNote(args(concurrent));
const [first, second] = await Promise.all([
	api.createExternalEventNote({ ...args(concurrent), draft: concurrentDraft }),
	api.createExternalEventNote({ ...args(concurrent), draft: { ...concurrentDraft, title: "Alternative" } }),
]);
assert.equal(first, second, "concurrent submissions share one note creation");
assert.equal(concurrent.writes(), 1);
await api.createExternalEventNote(args(concurrent, { ...event, uid: "different-uid", instanceId: "different" }));
assert.equal(await api.createExternalEventNote({ ...args(concurrent), draft: { ...concurrentDraft, title: "Third title" } }), first, "an empty metadata cache still uses fresh raw content to prevent duplicates");
assert.equal(concurrent.writes(), 2);

const collision = host();
const unrelated = collision.add("Planner/2026-11-11-Flight LJ731.md", {}, "Unrelated content");
const imported = await api.createExternalEventFile(collision.app, "Planner", event, "Travel", "en");
assert.equal(imported.path, "Planner/2026-11-11-Flight LJ731-2.md");
assert.equal(frontmatter(collision, imported).completed, false, "direct imports retain the incomplete default");
assert.ok(collision.contents.get(unrelated.path).endsWith("Unrelated content"));
const race = host();
const [raceA, raceB] = await Promise.all([
	api.createExternalEventNote(args(race)),
	api.createExternalEventNote(args(race, { ...event, uid: "other-uid", instanceId: "other" })),
]);
assert.notEqual(raceA.path, raceB.path, "different events racing for one filename allocate separate paths");
assert.equal(race.writes(), 2);

const invalid = host();
const valid = await api.prepareExternalEventNote(args(invalid));
for (const change of [
	{ sourceKey: "other" }, { title: "../Escape" }, { title: "" }, { startDate: "2026-02-30" }, { endDate: "2026-11-10" },
	{ frontmatter: { start_time: "25:00" } }, { frontmatter: { end_time: "10:00" } },
	{ frontmatter: { start_time: "10:00", end_time: "09:00" } },
	{ endDate: "2026-11-12", frontmatter: { start_time: "10:00" } },
	{ frontmatter: { notify_minutes: -1 } }, { frontmatter: { notify_minutes: 1440 } },
]) await assert.rejects(api.createExternalEventNote({ ...args(invalid), draft: { ...valid, ...change } }));
assert.equal(invalid.writes(), 0);
assert.equal(invalid.folderWrites(), 0, "validation failures occur before any vault mutation");

const originalZone = process.env.TZ;
try {
	for (const zone of ["UTC", "Asia/Seoul", "America/Los_Angeles"]) {
		process.env.TZ = zone;
		const local = host();
		const floating = { ...event, start: "2026-12-01T23:30:00", end: "2026-12-02T00:30:00", displayTimeZone: "America/New_York" };
		const floatingDraft = await api.prepareExternalEventNote(args(local, floating));
		assert.equal(floatingDraft.startDate, "2026-12-01");
		assert.equal(floatingDraft.endDate, "2026-12-02");
		assert.equal(floatingDraft.frontmatter.start_time, "23:30", "floating wall time ignores display-zone conversion");
		assert.equal(floatingDraft.frontmatter.end_time, "00:30");
		const overnight = await api.createExternalEventNote({ ...args(local, floating), draft: floatingDraft });
		assert.equal(overnight.path, "Planner/2026-12-01--2026-12-02-Flight LJ731.md", "timed multi-day spans retain both local dates");
		const allDay = { ...event, uid: "date-only", start: "2026-12-01", end: "2026-12-03", allDay: true, displayTimeZone: "Pacific/Auckland" };
		const allDayDraft = await api.prepareExternalEventNote(args(local, allDay));
		assert.equal(allDayDraft.endDate, "2026-12-03", "ICS exclusive endpoints are already normalized; never subtract a second day");
		allDayDraft.frontmatter.start_time = "09:00";
		allDayDraft.frontmatter.end_time = "10:00";
		const allDayNote = await api.createExternalEventNote({ ...args(local, allDay), draft: allDayDraft });
		assert.equal(allDayNote.path, "Planner/2026-12-01--2026-12-03-Flight LJ731.md");
		assert.equal(frontmatter(local, allDayNote).start_time, undefined);
		assert.equal(frontmatter(local, allDayNote).end_time, undefined);
	}
	process.env.TZ = "America/Los_Angeles";
	for (const [instant, expected] of [["2026-07-01T16:00:00Z", "12:00"], ["2026-12-01T16:00:00Z", "11:00"]]) {
		const seasonal = await api.prepareExternalEventNote(args(host(), { ...event, start: instant, end: undefined, displayTimeZone: "America/New_York" }));
		assert.equal(seasonal.frontmatter.start_time, expected, "fixed IANA zones follow seasonal offsets");
	}
} finally {
	if (originalZone === undefined) delete process.env.TZ;
	else process.env.TZ = originalZone;
}

const unsafeTitle = await api.prepareExternalEventNote(args(host(), { ...event, title: "Meeting / Q&A: <draft>" }));
assert.equal(unsafeTitle.title, "Meeting  Q&A draft", "source titles are made safe before entering the shared filename form");
assert.match(unsafeTitle.body, /# Meeting \/ Q&A: <draft>/, "the original source title stays in the body");
console.log("External event note draft and creation regressions passed.");

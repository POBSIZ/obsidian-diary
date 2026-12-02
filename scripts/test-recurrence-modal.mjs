import assert from "node:assert/strict";
import { deferred, findElements, loadRecurrenceModal, settle } from "./lib/recurrence-modal-test-host.mjs";

const api = await loadRecurrenceModal();

function controls(modal) {
	const find = (predicate) => findElements(modal.contentEl, predicate)[0];
	const button = (text) => find((element) => element.tagName === "BUTTON" && element.text === text);
	const field = (label) => {
		const input = find((element) => element.tagName === "INPUT" && element.attributes["aria-label"] === label);
		if (input) return input;
		const element = find((element) => element.tagName === "LABEL" && element.text.trim() === label);
		return element?.children.find((child) => child.tagName === "INPUT")
			?? element?.parent.children.find((child) => child.tagName === "INPUT");
	};
	const editor = (label) => find((element) => element.attributes["aria-label"] === label);
	const error = () => find((element) => element.classes.has("yearly-planner-modal-error"))?.text;
	const change = (input, value) => { input.value = value; input.dispatch("input"); };
	return { find, button, field, editor, error, change };
}

function fixture(overrides = {}) {
	Object.values(api.calls).forEach((calls) => { calls.length = 0; });
	api.notices.length = api.colors.length = api.modals.length = api.clipboardCalls.length = 0;
	const source = new api.TFile("Plans/2026-12-01-Team.md");
	const created = new api.TFile("Plans/2026-12-08-Team.md");
	const draft = {
		sourcePath: source.path, sourceId: "series", occurrenceDate: "2026-12-08",
		startDate: "2026-12-08", endDate: "2026-12-08", title: "Team", body: "# Team\n\n- [x] Prepare\n",
		frontmatter: { start_time: "9:30", end_time: "10:30", todo: true, completed: false, notify_minutes: 560, recurrence_id: "series", tags: ["work"], room: "A" },
		...overrides,
	};
	let files = [source];
	let scans = 0;
	const app = { vault: { getAbstractFileByPath: () => source } };
	const events = [];
	let onCreated = async (file) => { events.push(["created", file]); };
	const options = {
		event: { recurrenceSourcePath: source.path, recurrenceOccurrenceDate: draft.occurrenceDate },
		getPlannerFiles: () => { scans++; return files; },
		onCreated: (file) => onCreated(file),
	};
	api.behavior.prepare = async () => structuredClone(draft);
	api.behavior.create = async () => created;
	const modal = new api.RecurrenceOccurrenceModal(app, options);
	return { app, options, source, created, draft, modal, events, ...controls(modal),
		setOnCreated: (callback) => { onCreated = callback; },
		scans: () => scans, setFiles: (value) => { files = value; },
		open: async () => { modal.open(); await settle(); },
	};
}

{
	const parent = new api.Element();
	const form = api.createPlannerForm(parent);
	const title = api.createPlannerInputField(form, { label: "Title", type: "text", value: "Team" });
	const date = api.createPlannerInputField(form, { label: "Date", type: "date", value: "2026-12-08" });
	const todo = api.createPlannerCheckboxField(form, { label: "Todo", checked: true });
	assert.equal(form.classes.has("yearly-planner-file-options-form"), true, "drafts use the existing File options form surface");
	assert.equal(title.row.classes.has("diary-ui-field-row"), true);
	assert.equal(title.input.classes.has("yearly-planner-filename-input"), true);
	assert.equal(date.input.classes.has("yearly-planner-date-input"), true, "date and time inputs use shared mobile sizing rules");
	assert.equal(date.input.attributes["aria-label"], "Date");
	date.row.children.find((element) => element.tagName === "LABEL").onclick();
	assert.equal(date.input.focused, true, "a sibling label still focuses its shared input");
	assert.equal(todo.input.parent.classes.has("yearly-planner-checkbox-label"), true, "checkbox labels receive the shared mobile touch target");
	assert.equal(todo.row.classes.has("diary-ui-field-row"), true);
	assert.equal(todo.input.checked, true);
}

{
	const parent = new api.Element();
	let changes = 0;
	const fields = new api.PlannerScheduleFields(parent, {
		startTime: "09:30", endTime: "10:30", notifyTime: "09:20", onChange: () => { changes++; },
	});
	assert.equal(fields.allDayCheckbox.checked, false);
	assert.equal(fields.startTimeInput.disabled, false);
	assert.equal(fields.notifyTimeInput.value, "09:20");
	for (const input of [fields.startTimeInput, fields.endTimeInput, fields.notifyTimeInput]) {
		assert.equal(input.classes.has("yearly-planner-date-input"), true);
	}
	fields.startTimeInput.dispatch("input");
	assert.equal(changes, 1, "shared time controls notify their owning modal");
	fields.allDayCheckbox.checked = true;
	fields.allDayCheckbox.dispatch("change");
	assert.equal(changes, 2);
	assert.equal(fields.startTimeInput.value, "", "all-day clears start time as in File options");
	assert.equal(fields.endTimeInput.value, "", "all-day clears end time as in File options");
	assert.equal(fields.startTimeInput.disabled, true);
	assert.equal(fields.endTimeInput.disabled, true);
	assert.equal(fields.notifyTimeInput.disabled, false, "all-day notes can still have reminders");
	assert.equal(fields.notifyTimeInput.value, "09:20");
	fields.allDayCheckbox.checked = false;
	fields.allDayCheckbox.dispatch("change");
	assert.equal(fields.startTimeInput.disabled, false);
	assert.equal(fields.endTimeInput.disabled, false);
	assert.equal(fields.startTimeInput.value, "", "leaving all-day does not restore cleared times");
	const allDay = new api.PlannerScheduleFields(new api.Element(), {
		startTime: "09:30", endTime: "10:30", allDay: true, onChange() {},
	});
	assert.equal(allDay.startTimeInput.value, "", "an explicit all-day draft clears inherited times immediately");
	assert.equal(allDay.endTimeInput.disabled, true);
}

{
	const host = fixture();
	await host.open();
	assert.equal(host.editor("plannerNote.body").value, host.draft.body, "body is prefilled from the source draft");
	assert.equal(host.field("modal.startTime").value, "09:30");
	assert.equal(host.field("modal.notifyTime").value, "09:20");
	assert.equal(host.field("plannerNote.titleLabel").focused, true);
	assert.deepEqual(JSON.parse(host.editor("plannerNote.properties").value), { tags: ["work"], room: "A" });
	assert.equal(host.field("plannerNote.resetChecklist").checked, false, "checklist resets remain opt-in");
	for (const label of ["modal.todoFile", "modal.allDay", "plannerNote.resetChecklist"]) {
		assert.equal(host.field(label).parent.classes.has("yearly-planner-checkbox-label"), true, "draft checkboxes use the shared File options component");
	}
	for (const label of ["modal.startDate", "modal.endDate", "modal.startTime", "modal.endTime", "modal.notifyTime"]) {
		assert.equal(host.field(label).classes.has("yearly-planner-date-input"), true, "draft dates and times use shared controls");
	}
	assert.equal(host.editor("plannerNote.body").classes.has("diary-ui-textarea"), true);
	assert.equal(host.editor("plannerNote.properties").classes.has("diary-ui-textarea"), true);
	assert.equal(api.colors[0].options.inheritFrom, host.source);
	host.change(host.field("plannerNote.titleLabel"), "Unsaved change");
	host.button("modal.cancel").click();
	assert.equal(host.modal.opened, false);
	assert.equal(host.modal.contentEl.children.length, 0);
	assert.deepEqual(api.calls.creations, [], "cancel does not write a temporary or occurrence note");
	assert.equal(host.draft.title, "Team", "draft edits do not mutate the source input");
}

for (const notifyMinutes of ["", "   ", false, true, null, undefined]) {
	const host = fixture({ frontmatter: { start_time: "09:30", end_time: "10:30", notify_minutes: notifyMinutes } });
	await host.open();
	assert.equal(host.field("modal.notifyTime").value, "", "blank or nonnumeric reminder metadata does not become a midnight reminder");
	await host.button("plannerNote.createAction").click();
	assert.equal(api.calls.creations[0].draft.frontmatter.notify_minutes, undefined, "saving an unset reminder preserves its absence");
}

for (const [notifyMinutes, time] of [[0, "00:00"], ["0", "00:00"], [560, "09:20"], ["560", "09:20"]]) {
	const host = fixture({ frontmatter: { start_time: "09:30", end_time: "10:30", notify_minutes: notifyMinutes } });
	await host.open();
	assert.equal(host.field("modal.notifyTime").value, time, "explicit numeric midnight and daytime reminders remain valid");
	await host.button("plannerNote.createAction").click();
	assert.equal(api.calls.creations[0].draft.frontmatter.notify_minutes, Number(notifyMinutes));
}

for (const reject of [false, true]) {
	const host = fixture();
	const load = deferred();
	api.behavior.prepare = () => load.promise;
	host.modal.open();
	host.modal.close();
	if (reject) load.reject(new Error("Source unavailable"));
	else load.resolve(host.draft);
	await settle();
	assert.equal(host.modal.contentEl.children.length, 0, "a cancelled asynchronous load must not render or report errors");
	assert.deepEqual(api.calls.creations, []);
}

for (const [label, value, expectedError] of [
	["plannerNote.titleLabel", "", "plannerNote.invalidTitle"],
	["plannerNote.titleLabel", "Folder/Name", "plannerNote.invalidTitle"],
	["modal.startDate", "2026-02-30", "plannerNote.invalidDate"],
	["modal.endDate", "2026-12-07", "plannerNote.invalidDate"],
	["modal.startTime", "", "plannerNote.invalidTime"],
	["modal.endTime", "08:00", "modal.endTimeBeforeStart"],
]) {
	const host = fixture();
	await host.open();
	host.change(host.field(label), value);
	assert.equal(host.error(), expectedError);
	assert.equal(host.button("plannerNote.createAction").disabled, true);
	host.modal.contentEl.dispatch("keydown", { key: "Enter", ctrlKey: true });
	await settle();
	assert.deepEqual(api.calls.creations, [], "keyboard submission also validates the draft");
}

for (const value of ["{invalid", "[]", "null", '{"recurrence_rule":"FREQ=DAILY"}']) {
	const host = fixture();
	await host.open();
	host.change(host.editor("plannerNote.properties"), value);
	assert.match(host.error(), /^plannerNote\.(invalidProperties|managedProperty)/);
	assert.equal(host.button("plannerNote.createAction").disabled, true);
}

{
	const host = fixture();
	await host.open();
	host.change(host.field("modal.startDate"), "2026-12-09");
	host.field("modal.startDate").dispatch("change");
	assert.equal(host.field("modal.endDate").value, "2026-12-09", "moving the start advances an earlier end date");
	assert.equal(host.field("modal.endDate").min, "2026-12-09");
	host.field("modal.allDay").checked = true;
	host.field("modal.allDay").dispatch("change");
	assert.equal(host.field("modal.startTime").disabled, true);
	assert.equal(host.field("modal.endTime").disabled, true);
	assert.equal(host.field("modal.startTime").value, "");
	assert.equal(host.field("modal.endTime").value, "");
	await host.button("plannerNote.createAction").click();
	const sent = api.calls.creations[0].draft;
	assert.equal(sent.frontmatter.start_time, undefined);
	assert.equal(sent.frontmatter.end_time, undefined);
	assert.equal(sent.frontmatter.all_day, true);
	assert.equal(sent.occurrenceDate, "2026-12-08", "moving display dates preserves the original occurrence identity");
}

{
	const host = fixture();
	await host.open();
	const saved = deferred();
	api.behavior.create = () => saved.promise;
	host.change(host.field("plannerNote.titleLabel"), "Team review");
	host.change(host.editor("plannerNote.body"), "# Review\n\n- [x] Bring notes\n");
	host.change(host.editor("plannerNote.properties"), '{"room":"B","tags":["meeting"]}');
	host.field("plannerNote.resetChecklist").checked = true;
	const latestFiles = [host.source, new api.TFile("Plans/already-created.md")];
	host.setFiles(latestFiles);
	const action = host.button("plannerNote.createAction").click();
	host.modal.contentEl.dispatch("keydown", { key: "Enter", metaKey: true });
	host.modal.close();
	assert.equal(host.modal.opened, true, "saving cannot be dismissed midway through a write");
	assert.equal(host.modal.contentEl.attributes["aria-busy"], "true");
	assert.equal(host.modal.contentEl.querySelectorAll("input, button, textarea, select").every((element) => element.disabled), true);
	assert.equal(api.calls.creations.length, 1, "double submission creates once");
	assert.equal(host.scans(), 2, "load and save each request current files");
	assert.equal(api.calls.creations[0].plannerFiles, latestFiles);
	const sent = api.calls.creations[0].draft;
	assert.equal(sent.sourcePath, host.draft.sourcePath);
	assert.equal(sent.sourceId, host.draft.sourceId);
	assert.equal(sent.occurrenceDate, host.draft.occurrenceDate, "editing an occurrence preserves the repeat identity");
	assert.equal(sent.title, "Team review");
	assert.equal(sent.body, "# Review\n\n- [ ] Bring notes\n");
	assert.equal(sent.frontmatter.room, "B");
	assert.deepEqual(sent.frontmatter.tags, ["meeting"]);
	assert.equal(sent.frontmatter.diary_color_inherit, true);
	assert.equal(sent.frontmatter.notify_minutes, 560);
	saved.resolve(host.created);
	await action;
	assert.equal(host.modal.opened, false);
	assert.deepEqual(host.events, [["created", host.created]]);
	assert.deepEqual(api.notices, ["recurrence.createSuccess"]);
}

for (const failureStage of ["create", "route"]) {
	const host = fixture();
	await host.open();
	host.change(host.editor("plannerNote.body"), "Keep my edit");
	if (failureStage === "create") api.behavior.create = async () => { throw new Error("Disk full"); };
	else host.setOnCreated(async () => { throw new Error("Open failed"); });
	await host.button("plannerNote.createAction").click();
	assert.equal(host.modal.opened, true);
	assert.equal(host.editor("plannerNote.body").value, "Keep my edit", "errors preserve the user's draft");
	const retry = host.button(failureStage === "create" ? "plannerNote.createAction" : "modal.openFile");
	assert.equal(retry.disabled, false, "the failed action can be retried");
	assert.equal(host.modal.contentEl.attributes["aria-busy"], undefined);
	assert.match(host.error(), failureStage === "create" ? /plannerNote.createFailed: Disk full/ : /plannerNote.createdOpenFailed: Open failed/);
	assert.deepEqual(api.notices, [], "success is reported only after the file opens");
	assert.equal(host.editor("plannerNote.body").disabled, failureStage === "route", "a saved draft is frozen while opening can be retried");
	api.behavior.create = async () => host.created;
	host.setOnCreated(async (file) => host.events.push(["created", file]));
	await retry.click();
	assert.equal(host.modal.opened, false);
	assert.equal(api.calls.creations.length, failureStage === "create" ? 2 : 1, "open failures retry the existing file without creating again");
}

{
	const host = fixture();
	api.behavior.prepare = async () => { throw new Error("Missing source"); };
	await host.open();
	assert.match(host.error(), /Missing source/);
	assert.equal(host.button("plannerNote.createAction"), undefined);
	host.button("modal.cancel").click();
	assert.deepEqual(api.calls.creations, []);
}

function externalFixture(overrides = {}) {
	Object.values(api.calls).forEach((calls) => { calls.length = 0; });
	Object.values(api.externalCalls).forEach((calls) => { calls.length = 0; });
	api.notices.length = api.colors.length = api.modals.length = api.clipboardCalls.length = 0;
	const event = {
		id: "feed-instance", uid: "uid", instanceId: "2026-12-08T00:30:00Z", calendarId: "feed",
		title: "Remote team", start: "2026-12-08T00:30:00Z", end: "2026-12-08T01:30:00Z",
		allDay: false, displayTimeZone: "Asia/Seoul", color: "#123456", location: "Online", descriptionText: "Agenda\n- [x] Read notes",
	};
	const draft = {
		sourceKey: "feed/uid/2026-12-08T00:30:00Z", title: event.title, startDate: "2026-12-08", endDate: "2026-12-08",
		body: "\n# Remote team\n\nAgenda\n- [x] Read notes\n",
		frontmatter: {
			all_day: false, start_time: "09:30", end_time: "10:30", completed: false, color: event.color,
			diary_external_calendar: "feed", diary_external_event_uid: event.uid,
			diary_external_event_instance: event.instanceId, diary_external_event_source: "feed/uid/2026-12-08T00:30:00Z",
			location: "Online",
		},
		...overrides,
	};
	const created = new api.TFile("Plans/2026-12-08-Remote team.md");
	const app = {};
	const events = [];
	let onCreated = async (file) => { events.push(["created", file]); };
	const options = {
		event, calendarName: "Work calendar", folder: "Plans", locale: "ko",
		onCreated: (file) => onCreated(file),
		onRefresh: async () => { events.push(["refresh"]); return true; },
	};
	api.externalBehavior.prepare = async () => structuredClone(draft);
	api.externalBehavior.create = async () => created;
	const details = new api.ExternalEventModal(app, options);
	return {
		app, options, event, draft, created, events, details,
		setOnCreated: (callback) => { onCreated = callback; },
		async openEditor() {
			details.open();
			assert.deepEqual(api.externalCalls.preparations, [], "viewing source details does not prepare or write a note");
			assert.deepEqual(api.externalCalls.creations, []);
			controls(details).button("externalEvent.createMarkdown").click();
			await settle();
			const modal = api.modals.at(-1);
			assert.ok(modal instanceof api.PlannerNoteCreationModal, "external creation uses the same actual creation modal as recurrences");
			assert.equal(details.opened, false, "details yield to the editor instead of stacking active dialogs");
			return { modal, ...controls(modal) };
		},
	};
}

{
	const host = fixture();
	assert.ok(host.modal instanceof api.PlannerNoteCreationModal, "the recurrence adapter delegates its lifecycle to the shared modal");
}

for (const source of ["recurrence", "external"]) {
	for (const selection of ["default", "completed", "turned-off", "restored"]) {
		const host = source === "recurrence" ? fixture() : externalFixture();
		const editor = source === "recurrence" ? (await host.open(), host) : await host.openEditor();
		const todo = editor.field("modal.todoFile");
		const completed = editor.field("modal.completed");
		const completedRow = completed.parent.parent;
		assert.equal(completed.checked, false, "creation starts with no completed selection");
		assert.equal(completedRow.classes.has("yearly-planner-completed-row"), true, "creation uses the shared File options completed row");
		assert.equal(completedRow.classes.has("is-hidden"), !todo.checked, "completion is shown only for to-do notes");
		if (selection !== "default") {
			todo.checked = true;
			todo.dispatch("change");
			assert.equal(completedRow.classes.has("is-hidden"), false);
			completed.checked = true;
			completed.dispatch("change");
			if (selection === "turned-off" || selection === "restored") {
				todo.checked = false;
				todo.dispatch("change");
				assert.equal(completedRow.classes.has("is-hidden"), true);
				assert.equal(completed.checked, true, "temporarily hiding completion preserves its checkbox state");
				if (selection === "restored") {
					todo.checked = true;
					todo.dispatch("change");
					assert.equal(completedRow.classes.has("is-hidden"), false);
					assert.equal(completed.checked, true, "selecting to-do again restores the reviewed completion state");
				}
			}
		}
		await editor.button("plannerNote.createAction").click();
		const sent = (source === "recurrence" ? api.calls : api.externalCalls).creations[0].draft.frontmatter;
		assert.equal(sent.todo, selection === "default" ? source === "recurrence" : selection !== "turned-off");
		assert.equal(sent.completed, selection === "completed" || selection === "restored", "only the explicit visible to-do completion selection reaches creation");
	}
}

{
	const host = externalFixture();
	const original = structuredClone(host.event);
	const editor = await host.openEditor();
	assert.equal(editor.editor("plannerNote.body").value, host.draft.body);
	assert.equal(editor.field("modal.startTime").value, "09:30");
	assert.equal(editor.field("plannerNote.titleLabel").focused, true);
	assert.equal(editor.field("plannerNote.resetChecklist").checked, false);
	assert.deepEqual(JSON.parse(editor.editor("plannerNote.properties").value), { location: "Online" }, "source linking fields stay outside the editable properties");
	assert.equal(api.colors[0].options.inheritFrom, undefined, "an external calendar does not expose note color inheritance");
	assert.deepEqual(api.colors[0].options.initialSelection, { mode: "fixed", color: "#123456" });
	editor.change(editor.field("plannerNote.titleLabel"), "Unsaved copy");
	editor.button("modal.cancel").click();
	assert.equal(editor.modal.opened, false);
	const restored = api.modals.at(-1);
	editor.modal.close();
	assert.equal(api.modals.at(-1), restored, "a repeated close cannot open duplicate source detail dialogs");
	assert.ok(restored instanceof api.ExternalEventModal, "cancelling the editor returns to source details");
	assert.equal(restored.opened, true);
	assert.ok(controls(restored).find((element) => element.tagName === "H2" && element.text === original.title));
	assert.deepEqual(api.externalCalls.creations, [], "external draft cancellation leaves no temporary or local note");
	assert.deepEqual(host.event, original, "opening and editing a local copy never changes the feed event");
}

for (const property of ["diary_external_event_source", "diary_external_event_uid", "recurrence_source", "date_start", "completed", "title", "position"]) {
	const host = externalFixture();
	const editor = await host.openEditor();
	editor.change(editor.editor("plannerNote.properties"), JSON.stringify({ [property]: "changed" }));
	assert.match(editor.error(), /^plannerNote\.managedProperty:/);
	assert.equal(editor.button("plannerNote.createAction").disabled, true);
	editor.modal.contentEl.dispatch("keydown", { key: "Enter", metaKey: true });
	await settle();
	assert.deepEqual(api.externalCalls.creations, [], "the shared editor blocks source and managed property injection");
}

{
	const host = externalFixture();
	const original = structuredClone(host.event);
	const editor = await host.openEditor();
	editor.change(editor.field("plannerNote.titleLabel"), "Local review");
	editor.change(editor.field("modal.startDate"), "2026-12-09");
	editor.field("modal.startDate").dispatch("change");
	editor.change(editor.editor("plannerNote.body"), "# Local review\n- [x] Prepare\n```md\n- [x] Example\n```\n");
	editor.change(editor.editor("plannerNote.properties"), '{"location":"Room B"}');
	editor.field("plannerNote.resetChecklist").checked = true;
	const pending = deferred();
	api.externalBehavior.create = () => pending.promise;
	const saved = editor.button("plannerNote.createAction").click();
	editor.modal.contentEl.dispatch("keydown", { key: "Enter", ctrlKey: true });
	editor.modal.close();
	assert.equal(editor.modal.opened, true);
	assert.equal(editor.modal.contentEl.attributes["aria-busy"], "true");
	assert.equal(api.externalCalls.creations.length, 1, "repeated submits while saving create one local note");
	const sent = api.externalCalls.creations[0];
	assert.equal(sent.event, host.event, "the creator retains the original event identity and timestamps");
	assert.equal(sent.draft.sourceKey, host.draft.sourceKey);
	assert.equal(sent.draft.frontmatter.diary_external_event_source, host.draft.frontmatter.diary_external_event_source);
	assert.equal(sent.draft.startDate, "2026-12-09");
	assert.equal(sent.draft.endDate, "2026-12-09");
	assert.equal(sent.draft.title, "Local review");
	assert.equal(sent.draft.frontmatter.location, "Room B");
	assert.equal(sent.draft.frontmatter.color, "#123456");
	assert.equal(sent.draft.frontmatter.diary_color_inherit, undefined);
	assert.equal(sent.draft.body, "# Local review\n- [ ] Prepare\n```md\n- [x] Example\n```\n", "shared checklist reset preserves fenced examples");
	pending.resolve(host.created);
	await saved;
	assert.equal(editor.modal.opened, false);
	assert.deepEqual(host.events, [["created", host.created]]);
	assert.deepEqual(host.event, original);
	assert.deepEqual(api.notices, ["externalEvent.createSuccess"]);
	assert.equal(api.modals.filter((modal) => modal instanceof api.ExternalEventModal).length, 1, "success does not reopen source details");
}

for (const failureStage of ["create", "route"]) {
	const host = externalFixture();
	const editor = await host.openEditor();
	editor.change(editor.editor("plannerNote.body"), "Keep local edits");
	if (failureStage === "create") api.externalBehavior.create = async () => { throw new Error("Disk full"); };
	else host.setOnCreated(async () => { throw new Error("Open failed"); });
	await editor.button("plannerNote.createAction").click();
	assert.equal(editor.modal.opened, true);
	assert.equal(editor.editor("plannerNote.body").value, "Keep local edits");
	assert.match(editor.error(), failureStage === "create" ? /plannerNote.createFailed: Disk full/ : /plannerNote.createdOpenFailed: Open failed/);
	assert.deepEqual(api.notices, [], "external creation success waits for note opening");
	const retry = editor.button(failureStage === "create" ? "plannerNote.createAction" : "modal.openFile");
	assert.equal(retry.disabled, false);
	api.externalBehavior.create = async () => host.created;
	host.setOnCreated(async (file) => host.events.push(["created", file]));
	await retry.click();
	assert.equal(editor.modal.opened, false);
	assert.equal(api.externalCalls.creations.length, failureStage === "create" ? 2 : 1, "opening retries the saved note without creating it again");
}

for (const source of ["recurrence", "external"]) {
	const host = source === "recurrence" ? fixture() : externalFixture();
	const editor = source === "recurrence" ? (await host.open(), host) : await host.openEditor();
	const routed = deferred();
	host.setOnCreated(async (file) => { host.events.push(["opening", file]); await routed.promise; host.events.push(["opened", file]); });
	const saved = editor.button("plannerNote.createAction").click();
	await settle();
	assert.equal(editor.modal.opened, true, "the draft stays visible until the created note has opened");
	assert.equal(editor.modal.contentEl.attributes["aria-busy"], "true");
	assert.deepEqual(host.events, [["opening", host.created]]);
	assert.deepEqual(api.notices, [], "success is not announced before note routing finishes");
	editor.modal.contentEl.dispatch("keydown", { key: "Enter", metaKey: true });
	editor.modal.close();
	assert.equal(editor.modal.opened, true, "note routing retains the same busy/cancel guard as the write");
	assert.equal((source === "recurrence" ? api.calls : api.externalCalls).creations.length, 1);
	routed.resolve();
	await saved;
	assert.equal(editor.modal.opened, false);
	assert.deepEqual(host.events, [["opening", host.created], ["opened", host.created]]);
}

{
	const host = externalFixture();
	const pending = deferred();
	api.externalBehavior.prepare = () => pending.promise;
	const opening = host.openEditor();
	await settle();
	const modal = api.modals.at(-1);
	modal.close();
	pending.reject(new Error("Closed while loading"));
	await opening;
	assert.equal(modal.contentEl.children.length, 0, "closing an external draft ignores a later prepare failure");
	assert.deepEqual(api.externalCalls.creations, []);
	assert.ok(api.modals.at(-1) instanceof api.ExternalEventModal);
}

{
	const host = externalFixture();
	const editor = await host.openEditor();
	editor.button("modal.cancel").click();
	const details = api.modals.at(-1);
	const view = controls(details);
	const pending = deferred();
	host.options.onRefresh = async () => { host.events.push(["refresh"]); await pending.promise; return true; };
	const refresh = view.button("externalEvent.refreshCalendar");
	refresh.click();
	assert.equal(refresh.disabled, true, "source refresh retains its busy feedback after editor cancellation");
	pending.resolve();
	await settle();
	assert.equal(refresh.disabled, false);
	assert.equal(refresh.classes.has("is-complete"), true);
	assert.deepEqual(host.events, [["refresh"]]);
	const copy = view.button("externalEvent.copyDetails");
	copy.click();
	await settle();
	assert.equal(copy.disabled, false);
	assert.equal(copy.classes.has("is-complete"), true);
	assert.equal(refresh.classes.has("is-complete"), false, "the newest source action owns completion feedback");
	assert.deepEqual(api.clipboardCalls, [
		"Remote team\nexternalEvent.calendar: Work calendar\nexternalEvent.date: dates:2026-12-08T00:30:00Z--2026-12-08T01:30:00Z\nexternalEvent.time: time:ko:2026-12-08T00:30:00Z\nexternalEvent.location: Online\n\nAgenda\n- [x] Read notes",
	]);
	assert.deepEqual(api.externalCalls.creations, [], "refresh and copy stay read-only local-note actions");
}

console.log("Planner note creation modal regressions passed (shared forms, both source adapters, cancellation, validation, busy state, retries, source details).");

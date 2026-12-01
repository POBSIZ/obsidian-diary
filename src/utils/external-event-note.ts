import { App, TFile, stringifyYaml } from "obsidian";
import { t } from "../i18n";
import { formatPlannerBasename, isPlannerBasenameForDates } from "./date-formats";
import { getExternalCalendarDateTime } from "./external-calendar-timezone";
import {
	getExternalEventDateRangeLabel, getExternalEventEndDate, getExternalEventLinkKey,
	getExternalEventStartDate, getExternalEventTimeLabel, type ExternalCalendarEvent,
} from "./external-calendars";
import { validatePlannerNoteDraft, type PlannerNoteDraft } from "./planner-note-draft";
import { cloneRecurrenceProperties, readRecurrenceContent } from "./recurrence/occurrence-content";

export interface ExternalEventNoteDraft extends PlannerNoteDraft {
	sourceKey: string;
}

interface ExternalEventNoteArguments {
	app: App;
	folder: string;
	event: ExternalCalendarEvent;
	calendarName: string;
	locale: string;
}

const creations = new WeakMap<App, Map<string, Promise<TFile>>>();
// A just-created note may not have reached Obsidian's metadata cache yet.
const unindexedNotes = new WeakMap<App, Map<string, TFile>>();

/** Build an editable local copy without writing anything to the vault or feed. */
export function prepareExternalEventNote(args: ExternalEventNoteArguments): Promise<ExternalEventNoteDraft> {
	const { event } = args;
	const fields: Record<string, unknown> = { all_day: event.allDay, completed: false };
	if (event.color) fields.color = event.color;
	if (!event.allDay) {
		const start = getExternalCalendarDateTime(event.start, event.displayTimeZone);
		const end = event.end ? getExternalCalendarDateTime(event.end, event.displayTimeZone) : null;
		if (start) fields.start_time = formatTime(start);
		if (end) fields.end_time = formatTime(end);
	}
	const draft: ExternalEventNoteDraft = {
		sourceKey: getExternalEventLinkKey(event), title: sanitizeTitle(event.title) || "external",
		startDate: getExternalEventStartDate(event), endDate: getExternalEventEndDate(event),
		body: `\n# ${event.title}\n\n${formatExternalEventBody(args)}`, frontmatter: fields,
	};
	applyExternalIdentity(fields, event, draft);
	return Promise.resolve(draft);
}

/** Both direct creation and modal submission share source-identity deduplication. */
export async function createExternalEventNote(args: ExternalEventNoteArguments & { draft?: ExternalEventNoteDraft }): Promise<TFile> {
	const draft = args.draft ?? await prepareExternalEventNote(args);
	const key = getExternalEventLinkKey(args.event);
	if (draft.sourceKey !== key) throw new Error(t("plannerNote.sourceChanged"));
	let pending = creations.get(args.app);
	if (!pending) { pending = new Map(); creations.set(args.app, pending); }
	const inProgress = pending.get(key);
	if (inProgress) return inProgress;
	const creation = createNote(args, draft, key);
	pending.set(key, creation);
	try { return await creation; }
	finally { pending.delete(key); }
}

async function createNote(args: ExternalEventNoteArguments, draft: ExternalEventNoteDraft, key: string): Promise<TFile> {
	const existing = await findExistingNote(args.app, key);
	if (existing) return existing;
	const fields = cloneRecurrenceProperties(draft.frontmatter);
	validatePlannerNoteDraft(draft, fields);
	const title = draft.title.trim();
	const rangeEnd = draft.startDate === draft.endDate ? undefined : draft.endDate;
	const basename = formatPlannerBasename(draft.startDate, title, rangeEnd);
	if (!isPlannerBasenameForDates(basename, draft.startDate, rangeEnd)) throw new Error(t("dateFormats.ambiguousFilename"));
	const folder = (args.folder || "Planner").trim().replace(/^\/+|\/+$/g, "");
	applyExternalIdentity(fields, args.event, { ...draft, title });
	const content = `---\n${stringifyYaml(fields).trimEnd()}\n---\n${draft.body}`;
	if (folder && !args.app.vault.getAbstractFileByPath(folder)) {
		try { await args.app.vault.createFolder(folder); }
		catch (error) { if (!args.app.vault.getAbstractFileByPath(folder)) throw error; }
	}
	for (let counter = 1; counter < 10000; counter++) {
		const name = counter === 1 ? basename : `${basename}-${counter}`;
		if (!isPlannerBasenameForDates(name, draft.startDate, rangeEnd)) continue;
		const path = `${folder ? `${folder}/` : ""}${name}.md`;
		if (args.app.vault.getAbstractFileByPath(path)) continue;
		try {
			const file = await args.app.vault.create(path, content);
			rememberUnindexedNote(args.app, key, file);
			return file;
		} catch (error) {
			// Another event can win the same filename while create() is pending.
			if (!args.app.vault.getAbstractFileByPath(path)) throw error;
		}
	}
	throw new Error(t("dateFormats.ambiguousFilename"));
}

function applyExternalIdentity(fields: Record<string, unknown>, event: ExternalCalendarEvent, draft: ExternalEventNoteDraft): void {
	for (const key of Object.keys(fields)) {
		if (key.startsWith("diary_external_") || key.startsWith("recurrence_") || key === "position") delete fields[key];
	}
	Object.assign(fields, {
		diary_external_calendar: event.calendarId, diary_external_event_uid: event.uid,
		diary_external_event_instance: event.instanceId, diary_external_event_source: getExternalEventLinkKey(event),
		diary_external_event_linked_at: new Date().toISOString(), title: draft.title, completed: false,
	});
	delete fields.date_start;
	delete fields.date_end;
	if (draft.startDate !== draft.endDate) { fields.date_start = draft.startDate; fields.date_end = draft.endDate; }
}

async function findExistingNote(app: App, key: string): Promise<TFile | null> {
	const matches = (fields: Record<string, unknown> | undefined) => fields?.diary_external_event_source === key;
	const unindexed = unindexedNotes.get(app);
	const recent = unindexed?.get(key);
	if (recent && app.vault.getAbstractFileByPath(recent.path) === recent) {
		if (matches(app.metadataCache.getFileCache(recent)?.frontmatter)) { unindexed?.delete(key); return recent; }
		if (matches(readRecurrenceContent(await app.vault.read(recent)).frontmatter)) return recent;
	}
	unindexed?.delete(key);
	for (const file of app.vault.getMarkdownFiles()) {
		if (app.vault.getAbstractFileByPath(file.path) === file && matches(app.metadataCache.getFileCache(file)?.frontmatter)) return file;
	}
	return null;
}

function rememberUnindexedNote(app: App, key: string, file: TFile): void {
	let unindexed = unindexedNotes.get(app);
	if (!unindexed) { unindexed = new Map(); unindexedNotes.set(app, unindexed); }
	for (const [pendingKey, pendingFile] of unindexed) {
		if (app.vault.getAbstractFileByPath(pendingFile.path) !== pendingFile || app.metadataCache.getFileCache(pendingFile)?.frontmatter?.diary_external_event_source === pendingKey) unindexed.delete(pendingKey);
	}
	unindexed.set(key, file);
}

function formatExternalEventBody({ event, calendarName, locale }: ExternalEventNoteArguments): string {
	const lines = [`- Source calendar: ${calendarName}`, `- Date: ${getExternalEventDateRangeLabel(event)}`];
	const time = getExternalEventTimeLabel(event, locale);
	if (time) lines.push(`- Time: ${time}`);
	if (event.location) lines.push(`- Location: ${event.location}`);
	if (event.descriptionText) lines.push("", "## External description", "", event.descriptionText);
	return `${lines.join("\n")}\n`;
}

function formatTime(value: { hour: number; minute: number }): string {
	return `${String(value.hour).padStart(2, "0")}:${String(value.minute).padStart(2, "0")}`;
}

function sanitizeTitle(value: string): string { return value.replace(/[\\/:*?"<>|#\r\n\t]/g, "").trim(); }

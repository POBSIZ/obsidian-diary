import { App, TFile, stringifyYaml } from "obsidian";
import { validatePlannerNoteDraft } from "../planner-note-draft";
import { t } from "../../i18n";
import { formatPlannerBasename, isPlannerBasenameForDates, parsePlannerBasename } from "../date-formats";
import { getPlannerFileColor } from "../planner-colors";
import {
	getRecurrenceSourceDefinition, getSimpleRecurrenceFrequency, getRecurrenceInterval, getCalendarDateParts,
	materializeTargetPath, removeRecurrenceFrontmatter,
	type RecurrenceSourceDefinition,
} from "../recurrence";
import { expandSimpleRecurrenceDates } from "./calculation";
import { isValidDateString } from "./date";
import { cloneRecurrenceProperties, readRecurrenceContent } from "./occurrence-content";

export interface RecurrenceOccurrenceDraft {
	sourcePath: string;
	sourceId: string;
	occurrenceDate: string;
	startDate: string;
	endDate: string;
	title: string;
	body: string;
	frontmatter: Record<string, unknown>;
}

interface OccurrenceArguments {
	app: App;
	sourcePath: string;
	occurrenceDate: string;
	plannerFiles: TFile[];
}

const creations = new WeakMap<App, Map<string, Promise<TFile>>>();
// Obsidian indexes newly created files asynchronously. Remember only those awaiting indexing.
const unindexedOccurrences = new WeakMap<App, Map<string, TFile>>();

async function readSource(args: OccurrenceArguments) {
	const file = args.app.vault.getAbstractFileByPath(args.sourcePath);
	if (!(file instanceof TFile)) throw new Error(t("recurrence.sourceUnavailable"));
	const content = readRecurrenceContent(await args.app.vault.read(file));
	const source = getRecurrenceSourceDefinition(args.app, file, content.frontmatter);
	if (!source) throw new Error(t("recurrence.sourceUnavailable"));
	if (!isValidDateString(args.occurrenceDate) || !expandSimpleRecurrenceDates(
		source, { start: args.occurrenceDate, end: args.occurrenceDate },
		getSimpleRecurrenceFrequency(source.rule), getRecurrenceInterval(source.rule), getCalendarDateParts,
	).includes(args.occurrenceDate)) throw new Error(t("recurrence.sourceChanged"));
	return { source, ...content };
}

/** Prepare everything in memory. Closing the creation modal leaves the vault untouched. */
export async function prepareRecurrenceOccurrence(args: OccurrenceArguments): Promise<RecurrenceOccurrenceDraft> {
	const { source, frontmatter, body } = await readSource(args);
	const target = materializeTargetPath(source, args.occurrenceDate);
	removeRecurrenceFrontmatter(frontmatter);
	delete frontmatter.position;
	const color = getPlannerFileColor(args.app, source.file);
	if (color) frontmatter.color = color;
	else delete frontmatter.color;
	frontmatter.diary_color_inherit = true;
	frontmatter.completed = false;
	const draft: RecurrenceOccurrenceDraft = {
		sourcePath: source.file.path, sourceId: source.id, occurrenceDate: args.occurrenceDate,
		startDate: args.occurrenceDate, endDate: target.rangeEnd ?? args.occurrenceDate,
		title: target.title, body, frontmatter,
	};
	applyOccurrenceIdentity(frontmatter, source, draft);
	return draft;
}

/** The series/date lock covers both quick-create and modal submissions. */
export async function createRecurrenceOccurrenceFile(args: OccurrenceArguments & { draft?: RecurrenceOccurrenceDraft }): Promise<TFile> {
	const draft = args.draft ?? await prepareRecurrenceOccurrence(args);
	if (draft.sourcePath !== args.sourcePath || draft.occurrenceDate !== args.occurrenceDate) {
		throw new Error(t("recurrence.sourceChanged"));
	}
	let pending = creations.get(args.app);
	if (!pending) { pending = new Map(); creations.set(args.app, pending); }
	const key = `${draft.sourceId}|${args.occurrenceDate}`;
	const inProgress = pending.get(key);
	if (inProgress) return inProgress;
	const creation = createOccurrence(args, draft, key);
	pending.set(key, creation);
	try { return await creation; }
	finally { pending.delete(key); }
}

async function createOccurrence(args: OccurrenceArguments, draft: RecurrenceOccurrenceDraft, key: string): Promise<TFile> {
	const { source } = await readSource(args);
	if (source.id !== draft.sourceId) throw new Error(t("recurrence.sourceChanged"));
	// The anchor is already represented by the source note itself.
	if (args.occurrenceDate === source.anchorDate) return source.file;
	const existing = await findExistingOccurrence(args, source.id, key);
	if (existing) return existing;

	const fields = cloneRecurrenceProperties(draft.frontmatter);
	validatePlannerNoteDraft(draft, fields);
	const title = draft.title.trim();
	const rangeEnd = draft.endDate === draft.startDate ? undefined : draft.endDate;
	const sourceFormat = parsePlannerBasename(source.file.basename)?.format;
	const basename = formatPlannerBasename(draft.startDate, title, rangeEnd, sourceFormat);
	if (!isPlannerBasenameForDates(basename, draft.startDate, rangeEnd)) {
		throw new Error(t("dateFormats.ambiguousFilename"));
	}
	const folder = source.file.parent?.path ?? "";
	const path = `${folder ? `${folder}/` : ""}${basename}.md`;
	if (args.app.vault.getAbstractFileByPath(path)) throw new Error(t("recurrence.targetExists", { path }));
	applyOccurrenceIdentity(fields, source, { ...draft, title });
	const file = await args.app.vault.create(path, `---\n${stringifyYaml(fields).trimEnd()}\n---\n${draft.body}`);
	let unindexed = unindexedOccurrences.get(args.app);
	if (!unindexed) { unindexed = new Map(); unindexedOccurrences.set(args.app, unindexed); }
	for (const [pendingKey, pendingFile] of unindexed) {
		const indexed = args.app.metadataCache.getFileCache(pendingFile)?.frontmatter;
		const identityIndexed = indexed?.recurrence_role === "occurrence" && typeof indexed.recurrence_id === "string" &&
			typeof indexed.recurrence_occurrence_date === "string" && `${indexed.recurrence_id}|${indexed.recurrence_occurrence_date}` === pendingKey;
		if (args.app.vault.getAbstractFileByPath(pendingFile.path) !== pendingFile || identityIndexed) unindexed.delete(pendingKey);
	}
	unindexed.set(key, file);
	return file;
}


function applyOccurrenceIdentity(fields: Record<string, unknown>, source: RecurrenceSourceDefinition, draft: RecurrenceOccurrenceDraft): void {
	for (const key of Object.keys(fields)) {
		if (key.startsWith("recurrence_") || key.startsWith("diary_external_") || key === "position") delete fields[key];
	}
	Object.assign(fields, {
		recurrence_id: source.id, recurrence_role: "occurrence", recurrence_source_path: source.file.path,
		recurrence_occurrence_date: draft.occurrenceDate, recurrence_calendar: source.calendar,
		recurrence_rule: source.rule, recurrence_anchor_date: source.anchorDate,
		title: draft.title, completed: false,
	});
	delete fields.date_start;
	delete fields.date_end;
	if (draft.startDate !== draft.endDate) { fields.date_start = draft.startDate; fields.date_end = draft.endDate; }
}

async function findExistingOccurrence(args: OccurrenceArguments, sourceId: string, key: string): Promise<TFile | null> {
	const matches = (fm: Record<string, unknown> | undefined) => fm?.recurrence_role === "occurrence" && fm.recurrence_id === sourceId && fm.recurrence_occurrence_date === args.occurrenceDate;
	const unindexed = unindexedOccurrences.get(args.app);
	const recent = unindexed?.get(key);
	if (recent && args.app.vault.getAbstractFileByPath(recent.path) === recent) {
		if (matches(args.app.metadataCache.getFileCache(recent)?.frontmatter)) { unindexed?.delete(key); return recent; }
		if (matches(readRecurrenceContent(await args.app.vault.read(recent)).frontmatter)) return recent;
	}
	unindexed?.delete(key);
	const files = new Set([...args.app.vault.getMarkdownFiles(), ...args.plannerFiles]);
	for (const file of files) {
		if (args.app.vault.getAbstractFileByPath(file.path) === file && matches(args.app.metadataCache.getFileCache(file)?.frontmatter)) return file;
	}
	return null;
}

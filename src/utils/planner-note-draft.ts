import { t } from "../i18n";
import { isValidDateString } from "./recurrence/date";

/** Editable local-note content, independent of the calendar or repeat source. */
export interface PlannerNoteDraft {
	title: string;
	startDate: string;
	endDate: string;
	body: string;
	frontmatter: Record<string, unknown>;
}

const MANAGED_PROPERTIES = new Set([
	"title", "date_start", "date_end", "start_time", "end_time", "all_day",
	"todo", "completed", "notify_minutes", "color", "diary_color_id", "diary_color_inherit", "position",
]);

/** The form controls schedule fields; creators assign source identity fields. */
export function isPlannerNoteManagedProperty(key: string): boolean {
	return key.startsWith("recurrence_") || key.startsWith("diary_external_") || MANAGED_PROPERTIES.has(key);
}

export function validatePlannerNoteDraft(draft: PlannerNoteDraft, fields: Record<string, unknown>): void {
	fields.completed = fields.todo === true && fields.completed === true;
	if (!draft.title.trim() || /[\\/:*?"<>|#\r\n\t]/.test(draft.title)) throw new Error(t("plannerNote.invalidTitle"));
	if (!isValidDateString(draft.startDate) || !isValidDateString(draft.endDate) || draft.endDate < draft.startDate) {
		throw new Error(t("plannerNote.invalidDate"));
	}
	if (fields.all_day === true) { delete fields.start_time; delete fields.end_time; }
	for (const key of ["start_time", "end_time"]) {
		const value = fields[key];
		if (value === undefined || value === null || value === "") { delete fields[key]; continue; }
		if (typeof value !== "string" || !/^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(value.trim())) throw new Error(t("plannerNote.invalidTime"));
		fields[key] = value.trim().padStart(5, "0");
	}
	if (fields.end_time && !fields.start_time) throw new Error(t("plannerNote.invalidTime"));
	if (draft.startDate !== draft.endDate && fields.start_time && !fields.end_time) throw new Error(t("plannerNote.invalidTime"));
	if (typeof fields.start_time === "string" && typeof fields.end_time === "string" && draft.startDate === draft.endDate && fields.end_time < fields.start_time) {
		throw new Error(t("plannerNote.invalidTime"));
	}
	const reminder = fields.notify_minutes;
	if (reminder !== undefined && reminder !== null && reminder !== "") {
		const value = typeof reminder === "number" ? reminder : typeof reminder === "string" ? Number(reminder) : NaN;
		if (!Number.isInteger(value) || value < 0 || value > 1439) throw new Error(t("plannerNote.invalidReminder"));
		fields.notify_minutes = value;
	} else delete fields.notify_minutes;
}


/** Reset real Markdown tasks only; checked examples in fenced code stay intact. */
export function resetPlannerNoteChecklist(body: string): string {
	let fence: { character: string; length: number } | null = null;
	return body.replace(/[^\r\n]*(?:\r\n|\n|\r|$)/g, (line) => {
		const unquoted = line.replace(/^(?: {0,3}>[\t ]?)+/, "");
		const delimiter = /^[\t ]*(`{3,}|~{3,})(.*?)(?:\r?\n|\r)?$/.exec(unquoted);
		if (fence) {
			if (delimiter && delimiter[1]![0] === fence.character && delimiter[1]!.length >= fence.length && !delimiter[2]!.trim()) {
				fence = null;
			}
			return line;
		}
		if (delimiter) {
			if (delimiter[1]![0] !== "`" || !delimiter[2]!.includes("`")) {
				fence = { character: delimiter[1]![0]!, length: delimiter[1]!.length };
			}
			return line;
		}
		return line.replace(/^(\s*(?:>[\t ]*)*(?:[-+*]|\d+[.)])[\t ]+\[)[xX](\])/, "$1 $2");
	});
}

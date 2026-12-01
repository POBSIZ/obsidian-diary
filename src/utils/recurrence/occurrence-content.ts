import { parseYaml, stringifyYaml } from "obsidian";
import { t } from "../../i18n";

export { isPlannerNoteManagedProperty as isRecurrenceManagedProperty, resetPlannerNoteChecklist as resetRecurrenceChecklist } from "../planner-note-draft";

export function readRecurrenceContent(content: string): { frontmatter: Record<string, unknown>; body: string } {
	const opening = /^(?:\uFEFF)?---[\t ]*\r?\n/.exec(content);
	if (!opening) return { frontmatter: {}, body: content };
	const rest = content.slice(opening[0].length);
	const closing = /^---[\t ]*(?:\r?\n|$)/m.exec(rest);
	if (!closing) throw new Error(t("recurrence.invalidProperties"));
	let parsed: unknown;
	try {
		parsed = parseYaml(rest.slice(0, closing.index));
	} catch {
		throw new Error(t("recurrence.invalidProperties"));
	}
	if (parsed != null && (typeof parsed !== "object" || Array.isArray(parsed))) {
		throw new Error(t("recurrence.invalidProperties"));
	}
	return {
		frontmatter: cloneRecurrenceProperties((parsed ?? {}) as Record<string, unknown>),
		body: rest.slice(closing.index + closing[0].length),
	};
}

/** A deep copy preserves nested YAML and prevents draft edits from changing cached source values. */
export function cloneRecurrenceProperties(fields: Record<string, unknown>): Record<string, unknown> {
	try {
		const cloned: unknown = parseYaml(stringifyYaml(fields));
		if (!cloned || typeof cloned !== "object" || Array.isArray(cloned)) throw new Error();
		return cloned as Record<string, unknown>;
	} catch {
		throw new Error(t("recurrence.invalidProperties"));
	}
}

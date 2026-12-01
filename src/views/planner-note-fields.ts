import { App, parseYaml, stringifyYaml, TFile } from "obsidian";
import { t } from "../i18n";
import { createPlannerForm, createPlannerInputField, createPlannerCheckboxField, createPlannerEditorField, PlannerScheduleFields } from "../ui/planner-form-fields";
import { PlannerColorField } from "../ui/planner-color-field";
import { isPlannerNoteManagedProperty, type PlannerNoteDraft } from "../utils/planner-note-draft";
import { isValidDateString } from "../utils/recurrence/date";

function textValue(value: unknown): string {
	return typeof value === "string" ? value : "";
}

function timeValue(value: unknown): string {
	const match = textValue(value).match(/^(\d{1,2}):(\d{2})$/);
	return match ? `${match[1]?.padStart(2, "0")}:${match[2]}` : "";
}

function minutesTime(value: unknown): string {
	if ((typeof value !== "number" && typeof value !== "string") || (typeof value === "string" && !value.trim())) return "";
	const minutes = Number(value);
	return value == null || !Number.isInteger(minutes) || minutes < 0 || minutes > 1439
		? "" : `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

/** Form state stays in memory until the explicit create action. */
export class PlannerNoteFields<TDraft extends PlannerNoteDraft> {
	readonly title: HTMLInputElement;
	readonly body: HTMLTextAreaElement;
	readonly resetChecklist: HTMLInputElement;
	private readonly start: HTMLInputElement;
	private readonly end: HTMLInputElement;
	private readonly allDay: HTMLInputElement;
	private readonly startTime: HTMLInputElement;
	private readonly endTime: HTMLInputElement;
	private readonly todo: HTMLInputElement;
	private readonly notify: HTMLInputElement;
	private readonly color: PlannerColorField;
	private readonly properties: HTMLTextAreaElement;
	private readonly initialBody: string;
	private readonly sourceSupportsInheritance: boolean;

	constructor(parent: HTMLElement, app: App, private readonly draft: TDraft, onChange: () => void, source?: TFile) {
		this.sourceSupportsInheritance = Boolean(source);
		const form = createPlannerForm(parent);
		this.title = createPlannerInputField(form, { label: t("plannerNote.titleLabel"), type: "text", value: draft.title }).input;
		this.start = createPlannerInputField(form, { label: t("modal.startDate"), type: "date", value: draft.startDate }).input;
		this.end = createPlannerInputField(form, { label: t("modal.endDate"), type: "date", value: draft.endDate }).input;
		this.start.onchange = () => {
			if (this.end.value < this.start.value) this.end.value = this.start.value;
			this.end.min = this.start.value;
		};
		this.end.min = this.start.value;
		const fm = draft.frontmatter;
		const color = typeof fm.color === "string" ? fm.color : Array.isArray(fm.color) && typeof fm.color[0] === "string" ? fm.color[0] : undefined;
		this.color = new PlannerColorField(form, app, undefined, onChange, source ? { inheritFrom: source } : {
			initialSelection: typeof fm.diary_color_id === "string" ? { mode: "palette", id: fm.diary_color_id, color: color ?? "" } : color ? { mode: "fixed", color } : { mode: "theme" },
		});
		this.todo = createPlannerCheckboxField(form, {
			label: t("modal.todoFile"), inputClass: "yearly-planner-todo-checkbox", checked: fm.todo === true || fm.todo === "true",
		}).input;
		const schedule = new PlannerScheduleFields(form, {
			startTime: timeValue(fm.start_time), endTime: timeValue(fm.end_time),
			allDay: fm.all_day === true || fm.all_day === "true" || !(fm.start_time || fm.end_time),
			notifyTime: minutesTime(fm.notify_minutes), reminderDescription: t("plannerNote.reminderHint"), onChange,
		});
		this.allDay = schedule.allDayCheckbox;
		this.startTime = schedule.startTimeInput;
		this.endTime = schedule.endTimeInput;
		this.notify = schedule.notifyTimeInput;
		const content = createPlannerEditorField(form, {
			label: t("plannerNote.body"), description: t("plannerNote.bodyHint"), value: draft.body, spellcheck: true,
		});
		this.body = content.input;
		this.initialBody = this.body.value;
		this.resetChecklist = createPlannerCheckboxField(content.section, {
			label: t("plannerNote.resetChecklist"), description: t("plannerNote.resetChecklistHint"),
		}).input;
		const extra = Object.fromEntries(Object.entries(fm).filter(([key]) => !isPlannerNoteManagedProperty(key)));
		this.properties = createPlannerEditorField(form, {
			label: t("plannerNote.properties"), description: t("plannerNote.propertiesHint"),
			value: Object.keys(extra).length ? stringifyYaml(extra) : "",
		}).input;
		form.addEventListener("input", onChange);
		form.addEventListener("change", onChange);
	}

	private readProperties(): Record<string, unknown> {
		let parsed: unknown;
		try { parsed = this.properties.value.trim() ? parseYaml(this.properties.value) : {}; }
		catch { throw new Error(t("plannerNote.invalidProperties")); }
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || Object.getPrototypeOf(parsed) !== Object.prototype) {
			throw new Error(t("plannerNote.invalidProperties"));
		}
		const properties = parsed as Record<string, unknown>;
		for (const key of Object.keys(properties)) {
			if (isPlannerNoteManagedProperty(key)) throw new Error(t("plannerNote.managedProperty", { key }));
		}
		return properties;
	}

	getValidationError(): string | null {
		if (!this.title.value.trim() || /[\\/:*?"<>|#\r\n\t]/.test(this.title.value)) return t("plannerNote.invalidTitle");
		if (!isValidDateString(this.start.value) || !isValidDateString(this.end.value) || this.end.value < this.start.value) return t("plannerNote.invalidDate");
		if (!this.allDay.checked) {
			if (!this.startTime.value) return t("plannerNote.invalidTime");
			if (this.start.value !== this.end.value && !this.endTime.value) return t("modal.rangeEndTimeRequired");
			if (this.start.value === this.end.value && this.endTime.value && this.endTime.value < this.startTime.value) return t("modal.endTimeBeforeStart");
		}
		const colorError = this.color.getValidationError();
		if (colorError) return colorError;
		try { this.readProperties(); } catch (error) { return error instanceof Error ? error.message : t("plannerNote.invalidProperties"); }
		return null;
	}

	read(): TDraft {
		const frontmatter: Record<string, unknown> = {
			...Object.fromEntries(Object.entries(this.draft.frontmatter).filter(([key]) => isPlannerNoteManagedProperty(key))),
			...this.readProperties(),
			todo: this.todo.checked,
			all_day: this.allDay.checked,
		};
		for (const key of ["start_time", "end_time", "notify_minutes", "color", "diary_color_id"]) delete frontmatter[key];
		if (!this.allDay.checked) {
			frontmatter.start_time = this.startTime.value;
			if (this.endTime.value) frontmatter.end_time = this.endTime.value;
		}
		if (this.notify.value) {
			const [hours, minutes] = this.notify.value.split(":").map(Number);
			frontmatter.notify_minutes = (hours ?? 0) * 60 + (minutes ?? 0);
		}
		const color = this.color.getValues();
		if (this.sourceSupportsInheritance) frontmatter.diary_color_inherit = this.color.getSelection().mode === "inherit";
		else delete frontmatter.diary_color_inherit;
		if (color.color) frontmatter.color = color.color;
		if (color.colorId) frontmatter.diary_color_id = color.colorId;
		return { ...this.draft, title: this.title.value.trim(), startDate: this.start.value, endDate: this.end.value, body: this.body.value === this.initialBody ? this.draft.body : this.body.value, frontmatter };
	}
}

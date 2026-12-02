import { t } from "../i18n";
import { createUiDisclosure, createUiFieldRow } from "./components";

export function createPlannerForm(parent: HTMLElement): HTMLElement {
	return parent.createDiv({ cls: "yearly-planner-create-file-modal yearly-planner-file-options-form" });
}

export function createPlannerHint(parent: HTMLElement, text: string): HTMLElement {
	return parent.createDiv({ cls: "yearly-planner-create-file-hint", text });
}

/** Keep the label, input classes and mobile sizing identical in every note form. */
export function createPlannerInputField(parent: HTMLElement, options: {
	label: string;
	type: "text" | "date" | "time";
	value?: string;
	description?: string;
	onInput?: () => void;
}): { row: HTMLElement; input: HTMLInputElement } {
	const row = createUiFieldRow(parent, "yearly-planner-create-file-row");
	const label = row.createEl("label", { text: options.label });
	const input = row.createEl("input", {
		type: options.type,
		cls: options.type === "text" ? "yearly-planner-filename-input" : "yearly-planner-date-input",
		attr: { "aria-label": options.label },
	});
	// Sibling markup preserves the existing form layout. Clicking the label still focuses its field.
	label.onclick = () => input.focus();
	input.value = options.value ?? "";
	if (options.description) {
		input.title = options.description;
		createPlannerHint(row, options.description);
	}
	if (options.onInput) input.addEventListener("input", options.onInput);
	return { row, input };
}

export function createPlannerCheckboxField(parent: HTMLElement, options: {
	label: string;
	checked?: boolean;
	inputClass?: string;
	rowClass?: string;
	description?: string;
}): { row: HTMLElement; input: HTMLInputElement } {
	const row = createUiFieldRow(parent, `yearly-planner-create-file-row ${options.rowClass ?? ""}`.trim());
	const label = row.createEl("label", { cls: "yearly-planner-checkbox-label" });
	const input = label.createEl("input", { type: "checkbox", cls: options.inputClass });
	input.checked = options.checked ?? false;
	label.appendText(` ${options.label}`);
	if (options.description) createPlannerHint(row, options.description);
	return { row, input };
}

/** Keep completion controls and their visibility consistent across note forms. */
export class PlannerTodoFields {
	readonly todoCheckbox: HTMLInputElement;
	readonly completedCheckbox: HTMLInputElement;

	constructor(parent: HTMLElement, options: { todo?: boolean; completed?: boolean; onChange?: () => void } = {}) {
		this.todoCheckbox = createPlannerCheckboxField(parent, {
			label: t("modal.todoFile"), inputClass: "yearly-planner-todo-checkbox", checked: options.todo,
		}).input;
		const completed = createPlannerCheckboxField(parent, {
			label: t("modal.completed"), inputClass: "yearly-planner-completed-checkbox",
			rowClass: "yearly-planner-completed-row", checked: options.completed,
		});
		this.completedCheckbox = completed.input;
		const syncVisibility = () => completed.row.toggleClass("is-hidden", !this.todoCheckbox.checked);
		this.todoCheckbox.onchange = () => { syncVisibility(); options.onChange?.(); };
		this.completedCheckbox.onchange = () => options.onChange?.();
		syncVisibility();
	}

	getValues(): { todo: boolean; completed: boolean } {
		return { todo: this.todoCheckbox.checked, completed: this.todoCheckbox.checked && this.completedCheckbox.checked };
	}
}

/** Shared by new notes, File options and recurring occurrence drafts. */
export class PlannerScheduleFields {
	readonly allDayCheckbox: HTMLInputElement;
	readonly startTimeInput: HTMLInputElement;
	readonly endTimeInput: HTMLInputElement;
	readonly notifyTimeInput: HTMLInputElement;

	constructor(parent: HTMLElement, options: {
		startTime?: string | null;
		endTime?: string | null;
		allDay?: boolean;
		notifyTime?: string;
		reminderDescription?: string;
		onChange: () => void;
	}) {
		this.allDayCheckbox = createPlannerCheckboxField(parent, {
			label: t("modal.allDay"), inputClass: "yearly-planner-all-day-checkbox",
			checked: options.allDay ?? !(options.startTime || options.endTime), description: t("modal.allDayDesc"),
		}).input;
		this.startTimeInput = createPlannerInputField(parent, {
			label: t("modal.startTime"), type: "time", value: options.startTime ?? "", onInput: options.onChange,
		}).input;
		this.endTimeInput = createPlannerInputField(parent, {
			label: t("modal.endTime"), type: "time", value: options.endTime ?? "", onInput: options.onChange,
			description: t("modal.eventTimeDesc"),
		}).input;
		this.notifyTimeInput = createPlannerInputField(parent, {
			label: t("modal.notifyTime"), type: "time", value: options.notifyTime,
			description: options.reminderDescription ?? t("modal.notifyTimeDesc"), onInput: options.onChange,
		}).input;
		this.allDayCheckbox.onchange = () => { this.syncAllDay(); options.onChange(); };
		this.syncAllDay();
	}

	private syncAllDay(): void {
		if (this.allDayCheckbox.checked) {
			this.startTimeInput.value = "";
			this.endTimeInput.value = "";
		}
		this.startTimeInput.disabled = this.endTimeInput.disabled = this.allDayCheckbox.checked;
	}
}

/** Markdown and YAML share the existing planner editor styles. */
export function createPlannerEditorField(parent: HTMLElement, options: {
	label: string;
	description: string;
	value: string;
	spellcheck?: boolean;
}): { section: HTMLDetailsElement; input: HTMLTextAreaElement } {
	const section = createUiDisclosure(parent, { classes: "yearly-planner-create-file-row" });
	section.createEl("summary", { text: options.label });
	createPlannerHint(section, options.description);
	const input = section.createEl("textarea", {
		cls: "yearly-planner-filename-input diary-ui-textarea",
		attr: { "aria-label": options.label, rows: "8", spellcheck: String(options.spellcheck ?? false) },
	});
	input.value = options.value;
	return { section, input };
}

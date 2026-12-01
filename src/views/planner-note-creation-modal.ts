import { App, Modal, Notice, TFile } from "obsidian";
import { t } from "../i18n";
import { configureUiModalSurface, createUiButton, createUiError, createUiModalActionBar, focusUiInputOnDesktop } from "../ui/components";
import { resetPlannerNoteChecklist, type PlannerNoteDraft } from "../utils/planner-note-draft";
import { createPlannerHint } from "../ui/planner-form-fields";
import { PlannerNoteFields } from "./planner-note-fields";

export interface PlannerNoteCreationModalOptions<TDraft extends PlannerNoteDraft> {
	title: string;
	hint: string;
	context?: readonly { label: string; value: string }[];
	prepareDraft: () => Promise<TDraft>;
	createFile: (draft: TDraft) => Promise<TFile>;
	onCreated: (file: TFile) => void | Promise<void>;
	sourceFile?: (draft: TDraft) => TFile | undefined;
	successMessage?: string;
	onCancel?: () => void;
	contentClass?: string;
}

/** Both event sources edit local drafts through the same form and save states. */
export class PlannerNoteCreationModal<TDraft extends PlannerNoteDraft> extends Modal {
	private fields?: PlannerNoteFields<TDraft>;
	private errorEl!: HTMLElement;
	private createButton!: HTMLButtonElement;
	private closed = false;
	private saving = false;
	private createdFile?: TFile;

	constructor(app: App, private readonly options: PlannerNoteCreationModalOptions<TDraft>) { super(app); }

	onOpen(): void {
		this.closed = false;
		configureUiModalSurface(this.contentEl);
		this.contentEl.addClass("planner-note-creation-modal");
		if (this.options.contentClass) this.contentEl.addClass(this.options.contentClass);
		this.contentEl.createEl("h2", { text: this.options.title });
		this.contentEl.createEl("p", { text: t("plannerNote.loading"), attr: { role: "status" } });
		void this.load();
	}

	private async load(): Promise<void> {
		try {
			const draft = await this.options.prepareDraft();
			if (this.closed) return;
			const source = this.options.sourceFile?.(draft);
			this.contentEl.empty();
			this.contentEl.createEl("h2", { text: this.options.title });
			createPlannerHint(this.contentEl, this.options.hint);
			if (this.options.context?.length) {
				const context = this.contentEl.createDiv({ cls: "yearly-planner-file-options-title" });
				for (const { label, value } of this.options.context) createPlannerHint(context, `${label}: ${value}`);
			}
			this.fields = new PlannerNoteFields(this.contentEl, this.app, draft, () => this.validate(), source);
			this.errorEl = createUiError(this.contentEl, "yearly-planner-modal-error");
			const actions = createUiModalActionBar(this.contentEl, "yearly-planner-file-options-buttons");
			this.contentEl.insertBefore(this.errorEl, actions);
			createUiButton(actions, { text: t("modal.cancel"), onClick: () => this.close() });
			this.createButton = createUiButton(actions, { text: t("plannerNote.createAction"), variant: "cta", onClick: () => this.create() });
			this.contentEl.addEventListener("keydown", (event) => {
				if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && !event.isComposing) {
					event.preventDefault();
					void this.create();
				}
			});
			this.validate();
			focusUiInputOnDesktop(this.fields.title);
		} catch (error) {
			if (this.closed) return;
			this.contentEl.empty();
			this.contentEl.createEl("h2", { text: this.options.title });
			this.errorEl = createUiError(this.contentEl, "yearly-planner-modal-error");
			this.showError(error);
			const actions = createUiModalActionBar(this.contentEl, "yearly-planner-file-options-buttons");
			this.contentEl.insertBefore(this.errorEl, actions);
			createUiButton(actions, { text: t("modal.cancel"), onClick: () => this.close() });
		}
	}

	private validate(): boolean {
		if (!this.fields || !this.createButton) return false;
		const error = this.fields.getValidationError();
		this.errorEl.setText(error ?? "");
		this.createButton.disabled = this.saving || Boolean(error);
		return !error;
	}

	private showError(error: unknown): void {
		this.errorEl.setText(t("plannerNote.createFailed", { message: error instanceof Error ? error.message : String(error) }));
	}

	private async create(): Promise<void> {
		if (this.closed || this.saving || !this.fields || (!this.createdFile && !this.validate())) return;
		this.saving = true;
		const controls = Array.from(this.contentEl.querySelectorAll<HTMLInputElement | HTMLButtonElement | HTMLTextAreaElement | HTMLSelectElement>("input, button, textarea, select"));
		const previousDisabled = controls.map((control) => control.disabled);
		controls.forEach((control) => { control.disabled = true; });
		this.contentEl.setAttribute("aria-busy", "true");
		this.createButton.setText(t(this.createdFile ? "modal.openFile" : "plannerNote.creating"));
		try {
			if (!this.createdFile) {
				const draft = this.fields.read();
				if (this.fields.resetChecklist.checked) draft.body = resetPlannerNoteChecklist(draft.body);
				this.createdFile = await this.options.createFile(draft);
			}
			await this.options.onCreated(this.createdFile);
			new Notice(this.options.successMessage ?? t("externalEvent.createSuccess"));
			this.saving = false;
			this.close();
		} catch (error) {
			if (this.createdFile) this.errorEl.setText(t("plannerNote.createdOpenFailed", { message: error instanceof Error ? error.message : String(error) }));
			else this.showError(error);
		}
		finally {
			this.saving = false;
			this.contentEl.removeAttribute("aria-busy");
			controls.forEach((control, index) => { control.disabled = this.createdFile ? control.tagName !== "BUTTON" : previousDisabled[index] ?? false; });
			this.createButton.setText(t(this.createdFile ? "modal.openFile" : "plannerNote.createAction"));
		}
	}

	close(): void { if (!this.saving) super.close(); }
	onClose(): void {
		if (this.closed) return;
		this.closed = true;
		this.contentEl.empty();
		if (!this.createdFile) this.options.onCancel?.();
	}
}

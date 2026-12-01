import { App, TFile } from "obsidian";
import { t } from "../i18n";
import { createRecurrenceOccurrenceFile, prepareRecurrenceOccurrence, type RecurrenceOccurrenceDraft, type RecurrenceVirtualEvent } from "../utils/recurrence";
import { PlannerNoteCreationModal } from "./planner-note-creation-modal";

export interface RecurrenceOccurrenceModalOptions {
	event: RecurrenceVirtualEvent;
	getPlannerFiles: () => TFile[];
	onCreated: (file: TFile) => void | Promise<void>;
}

/** Source-specific data only; all form rendering and creation states are shared. */
export class RecurrenceOccurrenceModal extends PlannerNoteCreationModal<RecurrenceOccurrenceDraft> {
	constructor(app: App, options: RecurrenceOccurrenceModalOptions) {
		const { event } = options;
		super(app, {
			title: t("recurrence.createTitle"), hint: t("recurrence.createHint"),
			contentClass: "diary-occurrence-modal", successMessage: t("recurrence.createSuccess"),
			context: [
				{ label: t("recurrence.occurrenceDate"), value: event.recurrenceOccurrenceDate },
				{ label: t("recurrence.sourceNote"), value: event.recurrenceSourcePath },
			],
			prepareDraft: () => prepareRecurrenceOccurrence({ app, sourcePath: event.recurrenceSourcePath, occurrenceDate: event.recurrenceOccurrenceDate, plannerFiles: options.getPlannerFiles() }),
			sourceFile: (draft) => {
				const source = app.vault.getAbstractFileByPath(draft.sourcePath);
				if (!(source instanceof TFile)) throw new Error(t("recurrence.sourceUnavailable"));
				return source;
			},
			createFile: (draft) => createRecurrenceOccurrenceFile({ app, sourcePath: draft.sourcePath, occurrenceDate: draft.occurrenceDate, plannerFiles: options.getPlannerFiles(), draft }),
			onCreated: options.onCreated,
		});
	}
}

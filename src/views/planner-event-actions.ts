import type { App, TFile, WorkspaceLeaf } from "obsidian";
import type DiaryObsidian from "../main";
import { getExternalCalendarName, type ExternalCalendarEvent } from "../utils/external-calendars";
import { isRecurrenceVirtualEvent } from "../utils/recurrence";
import { ExternalEventModal } from "./external-event-modal";
import { RecurrenceOccurrenceModal } from "./recurrence-occurrence-modal";
import { getPlannerMarkdownFiles } from "./yearly-planner/file-utils";

/** Keep external and virtual-occurrence actions identical across planner views. */
export function openPlannerEventModal(
	app: App,
	plugin: DiaryObsidian,
	leaf: WorkspaceLeaf,
	event: ExternalCalendarEvent,
	render: () => void,
): void {
	const onCreated = async (file: TFile) => {
		await plugin.openPlannerFile(leaf, file);
		render();
	};
	if (isRecurrenceVirtualEvent(event)) {
		new RecurrenceOccurrenceModal(app, {
			event,
			getPlannerFiles: () => getPlannerMarkdownFiles(app, plugin.settings.plannerFolder || "Planner", plugin.settings.plannerFileScope ?? "vault"),
			onCreated,
		}).open();
		return;
	}
	new ExternalEventModal(app, {
		event,
		calendarName: getExternalCalendarName(plugin.settings, event.calendarId),
		folder: plugin.settings.plannerFolder || "Planner",
		locale: plugin.settings.locale ?? "en",
		onCreated,
		onRefresh: async () => {
			const ok = await plugin.refreshExternalCalendar(event.calendarId);
			render();
			return ok;
		},
	}).open();
}

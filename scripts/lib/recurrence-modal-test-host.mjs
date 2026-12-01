import { build } from "esbuild";

// A narrow DOM host: real modal/form code runs without opening Obsidian or a vault.
// JSON is a YAML subset; fixtures use it to test property shape, not YAML parsing.
const obsidian = `
export const notices = [];
export const modals = [];
export class Element {
	constructor(tagName = "div", options = {}) {
		this.tagName = tagName.toUpperCase(); this.children = []; this.listeners = {}; this.attributes = {};
		this.text = options.text ?? ""; this.classes = new Set((options.cls ?? "").split(" "));
		this.value = ""; this.disabled = false; this.checked = false; this.type = options.type;
		Object.assign(this.attributes, options.attr ?? {});
	}
	createEl(tagName, options = {}) { const child = new Element(tagName, options); child.parent = this; this.children.push(child); return child; }
	createDiv(options) { return this.createEl("div", options); }
	createSpan(options) { return this.createEl("span", options); }
	get parentElement() { return this.parent; }
	appendChild(child) {
		if (child.parent) child.parent.children = child.parent.children.filter((item) => item !== child);
		child.parent = this; this.children.push(child); return child;
	}
	appendText(text) { this.text += text; }
	insertBefore(child, target) {
		if (child.parent) child.parent.children = child.parent.children.filter((item) => item !== child);
		child.parent = this; this.children.splice(this.children.indexOf(target), 0, child); return child;
	}
	addClass(...names) { names.forEach((name) => this.classes.add(name)); }
	removeClass(...names) { names.forEach((name) => this.classes.delete(name)); }
	toggleClass(name, enabled) { if (enabled) this.classes.add(name); else this.classes.delete(name); }
	focus() { this.focused = true; }
	empty() { this.children = []; this.text = ""; }
	setText(text) { this.text = text; }
	setAttribute(key, value) { this.attributes[key] = value; }
	removeAttribute(key) { delete this.attributes[key]; }
	addEventListener(name, callback) { (this.listeners[name] ??= []).push(callback); }
	querySelectorAll(selector) {
		const matches = (element) => selector.split(",").some((part) => {
			const [tag, ...classes] = part.trim().split(".");
			return (!tag || tag.toUpperCase() === element.tagName) && classes.every((name) => element.classes.has(name));
		});
		return this.children.flatMap((child) => [...(matches(child) ? [child] : []), ...child.querySelectorAll(selector)]);
	}
	dispatch(name, attributes = {}) {
		const event = { target: this, preventDefault() { this.defaultPrevented = true; }, ...attributes };
		for (let node = this; node; node = node.parent) {
			node["on" + name]?.(event);
			for (const callback of node.listeners[name] ?? []) callback(event);
		}
		return event;
	}
}
export class App {}
export class TFile { constructor(path) { this.path = path; this.basename = path.split("/").pop().replace(/\\.md$/, ""); } }
export class Notice { constructor(message) { notices.push(message); } }
export class Modal {
	constructor(app) { this.app = app; this.contentEl = new Element(); this.opened = false; modals.push(this); }
	open() { this.opened = true; this.onOpen(); }
	close() { this.opened = false; this.onClose(); }
}
export const parseYaml = JSON.parse;
export const stringifyYaml = (value) => JSON.stringify(value, null, 2);
`;

const mocks = {
	obsidian,
	i18n: `export const t = (key, values = {}) => key + (values.message ? ": " + values.message : values.key ? ": " + values.key : "");`,
	components: `
export function configureUiModalSurface() {}
export function attachUiPressFeedback() {}
export const createUiBadge = (parent, options) => parent.createSpan({ text: options.text, cls: options.classes });
export function focusUiInputOnDesktop(input) { input.focused = true; }
export function createUiButton(parent, options) {
	const button = parent.createEl("button", { text: options.text, cls: options.classes });
	button.onclick = options.onClick; button.click = () => button.disabled ? undefined : button.onclick?.();
	return button;
}
export const createUiError = (parent, cls) => parent.createDiv({ cls });
export const createUiModalActionBar = (parent, cls) => parent.createDiv({ cls });
export const createUiFieldRow = (parent, cls) => parent.createDiv({ cls: "diary-ui-field-row " + cls });
export const createUiDisclosure = (parent, options) => parent.createEl("details", { cls: options.classes });
`,
	"planner-color-field": `
export const colors = [];
export class PlannerColorField {
	constructor(parent, app, file, onChange, options) {
		this.selection = options.inheritFrom ? { mode: "inherit" } : options.initialSelection ?? { mode: "default" };
		this.values = this.selection.mode === "fixed" ? { color: this.selection.color } : {};
		this.options = options; colors.push(this);
	}
	getValues() { return this.values; }
	getSelection() { return this.selection; }
	getValidationError() { return this.error ?? null; }
}`,
	recurrence: `
	export const calls = { preparations: [], creations: [] };
export const behavior = {};
export function prepareRecurrenceOccurrence(options) { calls.preparations.push(options); return behavior.prepare(options); }
export function createRecurrenceOccurrenceFile(options) { calls.creations.push(options); return behavior.create(options); }
`,
	"external-event-note": `
export const externalCalls = { preparations: [], creations: [] };
export const externalBehavior = {};
export function prepareExternalEventNote(options) { externalCalls.preparations.push(options); return externalBehavior.prepare(options); }
export function createExternalEventNote(options) { externalCalls.creations.push(options); return externalBehavior.create(options); }
`,
	"external-calendars": `
export const getExternalEventDateRangeLabel = (event) => "dates:" + event.start + "--" + event.end;
export const getExternalEventTimeLabel = (event, locale) => event.allDay ? "" : "time:" + locale + ":" + event.start;
`,
	"test-clipboard": `
export const clipboardCalls = [];
export const navigator = { clipboard: { writeText: async (text) => { clipboardCalls.push(text); } } };
`,
};

export async function loadRecurrenceModal() {
	const result = await build({
		stdin: {
			contents: `export { RecurrenceOccurrenceModal } from "./src/views/recurrence-occurrence-modal.ts";
export { PlannerNoteCreationModal } from "./src/views/planner-note-creation-modal.ts";
export { ExternalEventModal } from "./src/views/external-event-modal.ts";
export { createPlannerForm, createPlannerInputField, createPlannerCheckboxField, PlannerScheduleFields } from "./src/ui/planner-form-fields.ts";
export { Element, TFile, notices, modals } from "obsidian";
export { colors } from "./src/ui/planner-color-field";
export { behavior, calls } from "./src/utils/recurrence";
export { externalBehavior, externalCalls } from "./src/utils/external-event-note";
export { clipboardCalls } from "test-clipboard";`,
			resolveDir: process.cwd(), loader: "ts",
		},
		bundle: true, write: false, format: "esm", platform: "node", inject: ["test-clipboard"],
		plugins: [{
			name: "recurrence-modal-test-host",
			setup(builder) {
				builder.onResolve({ filter: /(?:obsidian|i18n|components|planner-color-field|recurrence|external-event-note|external-calendars|test-clipboard)$/ }, (args) => ({ path: args.path.split("/").pop(), namespace: "test-host" }));
				builder.onLoad({ filter: /.*/, namespace: "test-host" }, (args) => ({ contents: mocks[args.path], loader: "js" }));
			},
		}],
	});
	return import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString("base64")}`);
}

export function deferred() {
	let resolve, reject;
	const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
	return { promise, resolve, reject };
}

export const settle = () => new Promise((resolve) => setImmediate(resolve));

export function findElements(root, predicate) {
	return root.children.flatMap((element) => [...(predicate(element) ? [element] : []), ...findElements(element, predicate)]);
}

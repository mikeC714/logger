import { BoxRenderable, TextRenderable, InputRenderable, InputRenderableEvents } from "@opentui/core";
import { PALETTE } from "../utils/palette.ts";
import type { OVERLAY_CALLBACKS, OVERLAY_MODE } from "../../types/overlay.d.ts";



export function Overlay(main: any, callbacks: OVERLAY_CALLBACKS) {
	const container = new BoxRenderable(main, {
		id: "overlay",
		position: "absolute",
		left: "20%",
		top: "40%",
		width: "60%",
		height: 5,
		border: true,
		borderColor: PALETTE.border,
		backgroundColor: PALETTE.bg,
		titleAlignment: "left",
		flexDirection: "column",
		padding: 1,
		zIndex: 100,
		visible: false,
	});

	const promptText = new TextRenderable(main, { id: "overlay-prompt", content: "", fg: PALETTE.text });
	const input = new InputRenderable(main, { id: "overlay-input", width: "100%", value: "" });
	const hintText = new TextRenderable(main, { id: "overlay-hint", content: "Enter to confirm  ·  Esc to cancel", fg: PALETTE.border });

	let mode: OVERLAY_MODE | null = null;
	let deleteTarget: string | null = null;

	function open(nextMode: OVERLAY_MODE, target?: string) {
		mode = nextMode;
		deleteTarget = nextMode === "delete" ? target ?? null : null;
		hintText.content = "Enter to confirm  ·  Esc to cancel";
		hintText.fg = PALETTE.border;

		switch (nextMode) {
			case "create":
				container.title = "Create log";
				input.placeholder = "Enter log name";
			break;
			case "delete":
				container.title = "Delete log";
				input.placeholder = deleteTarget ?? "";
			break;
			case "search":
				container.title = "Search logs";
				input.placeholder = "search text";
			break;
			case "filter":
				container.title = "Filter log";
				input.placeholder = "Filter search";
			break;
		}

		container.visible = true;
		input.value = "";
		input.focus();
	}

	function close() {
		input.blur();
		container.visible = false;
		mode = null;
		deleteTarget = null;
	}

	function isOpen(): boolean {
		return mode !== null;
	}

	function cancel() {
		if (!mode) return;
		const finishedMode = mode;
		close();
		callbacks.onCancel(finishedMode);
	}

	input.on(InputRenderableEvents.ENTER, () => {
		if (!mode) return;
		const value = input.value.trim();

		if (mode === "delete" && value !== deleteTarget) {
			hintText.content = "Name doesn't match — try again, or Esc to cancel";
			hintText.fg = PALETTE.msgColor.fatal;
			input.value = "";
			return;
		}

		const finishedMode = mode;
		close();
		callbacks.onSubmit(finishedMode, value);
	});

	container.add(promptText);
	container.add(input);
	container.add(hintText);

	return { input:container, inputField:input, open, close, isOpen, cancel };
}

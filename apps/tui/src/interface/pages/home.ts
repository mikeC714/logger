import { BoxRenderable } from "@opentui/core";
import { SideBar } from "../comps/sidebar.ts";
import { Body } from "../comps/body.ts";
import { Footer } from "../comps/footer.ts";
import { Input } from "../comps/input.ts";
import { HOME_HINTS } from "../utils/hints.ts";
import type { LOG_API } from "../../types/api/log.d.ts";
import type { HOME_CB } from "../../types/cb.d.ts";

export function HomePage(main:any, log:LOG_API, user:string, { onOpen }:HOME_CB) {
	let currentQuery = "";
	let currHovered = "";
	let currEntries:Array<string | any> = [];
	let active = true;

	const mainContent = new BoxRenderable(main, {
		id: "mainContent",
		width: "100%",
		flexGrow: 1,
		flexDirection: "row",
	});
	const container = new BoxRenderable(main, {
		id: "homePage",
		width: "100%",
		height: "100%",
		flexDirection: "column",
	});

	const sideBar = SideBar(
		main, 
		log.list(), 
		(projectKey:string | null, mode:string | null) => {
			if(mode === "display"){
				if(projectKey) onOpen(projectKey);
				return;
			}
			handleHover(projectKey)
		}
	);

	const { body, unhide, showRecentEntries, showLog, showEmpty } = Body(main);
	const { footer, showWarnErrorCount, setMode: setFooterMode } = Footer(main, HOME_HINTS);
	const { input, open, isOpen, close, cancel } = Input(main, {
		onSubmit: (mode, value) => {
			currHovered = value;
			handleInputSubmit(mode, value) 
		},
		onCancel: () => handleInputCancel(),
	});

	function handleHover(projectKey: string | null) {
		if (!projectKey) {
			showEmpty();
			return;
		};
		log.preview(projectKey).then((entries:any) => {
			currEntries = entries;
			showLog(projectKey, entries)
		});
		log.getLogAnalytics(projectKey).then((count:any) => showWarnErrorCount(count));	
	};

	async function refreshSidebar() {
		const visible = await log.filter(currentQuery);
		sideBar.setNames(visible, log.list().length);
		if (visible.length === 0) showEmpty();
	};

	function returnToNormal() {
		setFooterMode("normal");
		close();
		sideBar.focus();
	};

	function handleInputCancel() {
		returnToNormal();
	};

	function handleInputSubmit(mode:any, value: string) {
		switch (mode) {
			case "create":
				log.create(value).then(() => {
					refreshSidebar();
					returnToNormal();
				});
			break;
			case "delete": 
				const indexBeforeDelete = sideBar.getSelectedIndex();
				 log.delete(value).then(() => {
					refreshSidebar();
					sideBar.selectIndexClamped(indexBeforeDelete);
					returnToNormal();
				});
			break;
			case "filter":
				currentQuery = value;
				refreshSidebar();
				returnToNormal();
			break;
		};
	};	

	function openCreate() {
		setFooterMode("create");
		open("create");
	};
	function openDelete() {
		const target = sideBar.getHovered();
		if (!target) return; 

		setFooterMode("delete");
		open("delete", target);
	};
	function openFilter() {
		setFooterMode("filter");
		open("filter");
	};
	function refresh(){
		log.preview(currHovered);	
	};
	function clearFilter(){
		currentQuery = "";
		refreshSidebar();
	};


	main.keyInput.on("keypress", (key: any) => {
		if(!active) return;

		if(isOpen()) {
			if (key.name === "escape") cancel();
			return; 
		};

		switch (key.name){
			case "n": 
				openCreate(); 
				key.preventDefault();
			break;
			case "d": 
				openDelete();
				key.preventDefault();
			break;
			case "h":
				 unhide(user, currHovered, currEntries);
				key.preventDefault();
			break;
			case "r": 
				refresh(); 
				key.preventDefault();
			break; 
			case "/":
				openFilter(); 
				key.preventDefault();
			break;
			case "c":
				clearFilter();
				key.preventDefault();
			break;
		};

	});

	mainContent.add(sideBar.container);
	mainContent.add(body);
	container.add(mainContent);
	container.add(footer);
	container.add(input);

	return {
		Home: container,
		setActive(value:boolean){
			active = value;
			if(value) sideBar.focus();
		}
	};
};

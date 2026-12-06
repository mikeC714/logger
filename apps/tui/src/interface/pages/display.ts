import { LogTable } from "../comps/table.ts";
import { Footer } from "../comps/footer.ts";
import { Input } from "../comps/input.ts";
import { BoxRenderable } from "@opentui/core";
import { DISPLAY_HINTS } from "../utils/hints.ts";
import type { LOG_API } from "../../types/api/log.d.ts";
import type { LOG_DATA } from "../../types/data/log.d.ts";
import type { DISPLAY_CB } from "../../types/cb.d.ts";


export function DisplayPage(main:any, log:LOG_API, { onBack }:DISPLAY_CB){
	let projectKey: string | null = null;
	let active = false;

	const container = new BoxRenderable(main,{
		id:"displayContainer",
		width:"100%",
		height:"100%",
		flexDirection:"column",
	});

	const { table, showLog, showEmpty } = LogTable(main, projectKey!);
	const { footer, showWarnErrorCount, setMode } = Footer(main, DISPLAY_HINTS);		
	const { input, open, close, isOpen, cancel } = Input(main, {
		onSubmit:(_, value) => handleInputSubmit(value),
		onCancel: () => handleInputCancel()
	});

	async function load(query = ""){
		const key = projectKey;
		if(!key) return;
		try{
			const logs:Array<LOG_DATA> | any = query
				? await log.filterLog(key, query)
				: await log.getAllLogs(key);

			if(logs?.length === 0 || logs === undefined) showEmpty(key); 

			showLog(key, logs);
			main.requestRender();
		}catch(e){
			console.error(`FAILURE:${e}`);
			throw e;
		}
	};

	function setValue(key:string){
		projectKey = key;
		setMode("normal");
		load();
		log.getLogAnalytics(key).then((count:any) => {
			if(key === projectKey) showWarnErrorCount(count);
		});
	};

	function openFilter(){
		setMode("filter");
		open("filter");
	};

	function handleInputSubmit(value:string){
		load(value.trim());
		setMode("normal");
	};

	function handleInputCancel(){
		setMode("normal");
		close();
	};

	main.keyInput.on("keypress", (key: any) => {
		if(!active) return;

		if (isOpen()) {
			if (key.name === "escape"){
				cancel();
				key.preventDefault();
			};
				
			return; 
		};

		switch (key.name) {
			case "r": 
				load(); 
				key.preventDefault();
			break;
			case "/": 
				openFilter(); 
				key.preventDefault();
			break;
			case "escape": 
				onBack(); 
				key.preventDefault();
			break;
		};
	});

	container.add(table);
	container.add(input);
	container.add(footer);

	return { 
		Display:container,
		setValue,
		setActive(value:boolean){ active = value }
	};
}




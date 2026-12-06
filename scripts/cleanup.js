// USED TO CLEAN UP DEV
// DEV CREATES DATABASE FILE N CILD.PID FILE
// SCRIPT IS BEING USED TO DELETE THOSE FILES IF THEY ACCIDENTALLY SLIP THROUGH

import { rmSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

function cleanup(fileName, subDir){
	let file = "";
	try{
		// obtain root
		const dirname = resolve(import.meta.dirname, "..");

		// check if there are sub dirs
		// true join
		// false join only dirname and file
		if(subDir){
			file = join(dirname, ...subDir, fileName);
		}else{
			file = join(dirname, fileName)
		}; 

		console.log("FILES", file)

		// check if path is a file
		if(!statSync(file).isFile()) return;


		// remove path
		rmSync(file);

	}catch(e){
		if(e === "ENOENT") return;
		throw e;
	}
};

cleanup("db.sqlite", ["apps", "tui", "src"]);
cleanup("child.pid", ["apps", "tui", "src", "child"]);

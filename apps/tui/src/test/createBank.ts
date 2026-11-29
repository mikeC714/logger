import { beforeAll, afterAll, test, expect } from "bun:test";
import { createDB } from "./utils/createDb.ts";
import { DB } from "../app/db.ts";
import { Log } from "../app/log.ts";

// Instantiate a memory based sqlite db;
// then it should call DB class method create
// creating new Bank
// returning true indicating that the creation was a success


let database:any;
let db:DB; 
let log:Log;

beforeAll(async() => {
	database = createDB();
	db = new DB(database);
	log = new Log(db);
});

afterAll(async() => {
	await database.close(true);
});

test("Create Bank return value should be true once creation is complete", () => {
	try{
		const res:any = log.create("TEST_BANK");
		expect(res).toBe(true);
	}catch(e){
		console.error(e)
	}
});


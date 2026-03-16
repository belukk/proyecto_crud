const DataBase=require("better-sqlite3");
const db = new DataBase("./animales.db");

db. exec(`
     CREATE TABLE IF NOT EXISTS ANIMALES (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     nombre TEXT NOT NULL
);
`);
console.log("tabla ANIMALES lista");

module.exports =db;

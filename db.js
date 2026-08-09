const Database = require('better-sqlite3');
const db = new Database('user_data.db');

db.exec(`
    CREATE TABLE IF NOT EXISTS user_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    text TEXT,
    time TEXT NOT NULL,
    type TEXT NOT NULL
    )`);

module.exports = db;
/*
    class use {
        write () {
            db.prepare(`INSERT INTO user_data (amount, text, time, type)VALUES (?,?,?,?)`);
        }
        
    }

module.exports = {db, use};
*/

//or

/*
db.prepare(`INSERT INTO user_data (amount, text, time, type)VALUES (?,?,?,?)`);

db.export = db;

*/


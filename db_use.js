const db = require('./db.js');

class db_use{
    constructor () {
    }

    write(){
        return db.prepare(`INSERT INTO user_data (amount, text, time, type)VALUES (?,?,?,?)`);
    }
    serach(){
        return db.prepare('SELECT id, amount, text, time, type FROM user_data ORDER BY id');
    }
    db_d(){
        return db.prepare('DELETE FROM user_data WHERE id = ?');
    }
}

const db_rel_use = new db_use();

module.exports = db_rel_use;
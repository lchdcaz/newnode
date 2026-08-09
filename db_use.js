const db = require('./db.js');

class db_use{
    constructor () {
    }

    write(){
        return db.prepare(`INSERT INTO user_data (amount, text, time, type)VALUES (?,?,?,?)`);
    }
    serach(){
        return db.prepare('SELECT id, amount, text, time, type FROM user_data ORDER BY time DESC');
    }
    s_d(){
        return db.prepare('SELECT id, amount, text, time, type FROM user_data ORDER BY time DESC LIMIT 50');
    }
}

const db_rel_use = new db_use();

module.exports = db_rel_use;
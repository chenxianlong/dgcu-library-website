import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(process.env.LIBRARY_DB_PATH || './data/library.sqlite');
db.prepare("UPDATE resources SET status='archived', updated_at=? WHERE id=?").run(new Date().toISOString(), 'youyue-foreign-books');
db.close();

import pg from 'pg';

const { Pool } = pg;

// Prefer DATABASE_URL. Alternatively, pg supports PGHOST, PGUSER, etc.
const connectionString = "postgresql://vasusharma@localhost:5432/helloworld";
console.log('Using database connection string:', connectionString);

export const pool = new Pool({ connectionString });

export async function query(text, params) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  // minimal log for visibility during demos
  console.log('db query', { text, duration, rows: res.rowCount });
  return res;
}



export async function checkConnection() {
  try {
    await query('SELECT 1');
    return true;
  } catch (err) {
    console.error('DB connection failed:', err.message);
    return false;
  }
}




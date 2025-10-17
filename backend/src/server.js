import express from 'express';
import dotenv from 'dotenv';
import { checkConnection, query } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Simple CORS (no dependency)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.get('/api/health', async (req, res) => {
  const dbOk = await checkConnection();
  res.json({ ok: true, db: dbOk });
});

app.get('/api/hello', async (req, res) => {
  try {
    const result = await query('SELECT NOW() as now');
    const now = result.rows[0]?.now;
    res.json({ message: 'Hello from Express + PostgreSQL!', now });
  } catch (err) {
    res.status(500).json({ error: 'Database query failed', details: err.message });
  }
});

app.post('/api/todos' , async (req, res) => {
  const { task } =  req.body;
  if(!task){
    return res.status(400).json({error: 'Task is required'});
  }

  try {
    const result = await query('INSERT INTO todos (task) VALUES ($1) RETURNING *', [task]);
    res.status(201).json(result.rows[0]);
  }
  catch (err){
    res.status(500).json({ error: 'Failed to create todo', details: err.message });
  }
});

app.post('/api/todos/:id' , async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM todos WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json({ message: 'Todo deleted', todo: result.rows[0] });
  }
  catch (err){
    res.status(500).json({ error: 'Failed to delete todo', details: err.message });
  }
});

app.listen(PORT, async () => {
  const dbOk = await checkConnection();
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`Database connection: ${dbOk ? 'OK' : 'FAILED'}`);
  try {
    const info = await query("select current_database() as db, current_user as usr, current_setting('search_path') as search_path");
    const { db, usr, search_path } = info.rows[0] || {};
    console.log(`Connected to db='${db}' as user='${usr}', search_path='${search_path}'`);
  } catch (e) {
    console.log('Unable to fetch connection info:', e.message);
  }
});

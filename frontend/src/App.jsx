import React, { use, useEffect, useState } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export default function App() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [healthLoading, setHealthLoading] = useState(false)
  const [health, setHealth] = useState(null)
  const [healthError, setHealthError] = useState(null)
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState([])

  useEffect(()=> {
    const fetchTodos = async () => {
      try {
        const res = await fetch (`${API_BASE}/api/todos`)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        setTodos(data)
      }
      catch (err){
        console.error('Failed to fetch todos:', err)
      }
    };
    fetchTodos();
  } , []);

  const addTask = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ task }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const newTodo = await res.json();
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      setTask('');
    }
    catch (err){
      console.error('Failed to add todo:', err);
    }
    finally{
      setLoading(false);
    }

  }

  const deleteTask = async (id) => {
    setLoading(true);
    try {
      await fetch(`${API_BASE}/api/todos/${id}`, {
        method: 'DELETE',
      });
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    }
    catch (err){
      console.error('Failed to delete todo:', err);
    }
    finally{
      setLoading(false);
    }
  }



  async function callHello() {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await fetch(`${API_BASE}/api/hello`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setResult(data)
    } catch (e) {
      setError(e.message || String(e))
    } finally {
      setLoading(false)
    }
  }

  async function callHealth() {
    setHealthLoading(true)
    setHealthError(null)
    setHealth(null)
    try {
      const res = await fetch(`${API_BASE}/api/health`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setHealth(data)
    } catch (e) {
      setHealthError(e.message || String(e))
    } finally {
      setHealthLoading(false)
    }
  }

  return (
    <div className="card">
      <h1 className="title">Hello World – Frontend</h1>
      <p className="subtitle">React + Vite • Express + PostgreSQL</p>
      <div className="row" style={{ marginBottom: 8 }}>
        <button className="btn" onClick={callHello} disabled={loading}>
          {loading ? 'Loading…' : 'Call /api/hello'}
        </button>
        <button className="btn" onClick={callHealth} disabled={healthLoading}>
          {healthLoading ? 'Loading…' : 'Call /api/health'}
        </button>
        <span className="code">{API_BASE}</span>
      </div>
      {(result || error) && (
        <div className="result">{error ? `Error: ${error}` : JSON.stringify(result, null, 2)}</div>
      )}
      {(health || healthError) && (
        <div className="result">{healthError ? `Error: ${healthError}` : JSON.stringify(health, null, 2)}</div>
      )}

      <div  style ={{ padding: 20 , maxWidth: 400 , marginTop: 20 , border: '1px solid #ccc' , borderRadius: 8}}>
        <h2> Todo List</h2>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12}}>
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a new task"
          />
          <button className="btn" onClick={addTask} disabled={loading || !task.trim()}>
            {loading ? 'Adding…' : 'Add Task'}
          </button>
        </div>
        <ul style={{ listStyle: 'none', padding: 0}}> 
          {todos.map((t)=> (
            <li key={t.id}
            style = {{ display: 'flex' , alignItems: 'center' , justifyContent: 'space-between' , padding: '8px 0' }}
            >
              <span>{t.task}</span>
            <button 
            onClick={()=> deleteTask(t.id)}
              style = {{ marginLeft: 10 , color: 'red' , fontWeight: 'bold', border: 'none', background: 'none', cursor: 'pointer'}}
              >
                Delete
              </button>
          </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

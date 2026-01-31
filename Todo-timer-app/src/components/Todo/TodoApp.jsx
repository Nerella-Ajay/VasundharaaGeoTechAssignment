import { useEffect, useReducer, useState } from "react";
import FilterControls from "./FilterControls";
import TodoItem from "./TodoItem";

// The Reducer manages all state transitions
const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, { 
        id: Date.now(), 
        text: action.payload.text, 
        priority: action.payload.priority, 
        done: false 
      }];
    case "TOGGLE":
      return state.map(t => t.id === action.payload ? { ...t, done: !t.done } : t);
    case "DELETE":
      return state.filter(t => t.id !== action.payload);
    default:
      return state;
  }
};

export default function TodoApp() {
  // This is the safest way to load LocalStorage in React
  const [todos, dispatch] = useReducer(todoReducer, [], () => {
    try {
      const saved = localStorage.getItem("vite_todo_data");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to load todos:", error);
      return [];
    }
  });

  const [filter, setFilter] = useState("all");
  const [priority, setPriority] = useState("Medium");

  // Save to localStorage whenever 'todos' changes
  useEffect(() => {
    localStorage.setItem("vite_todo_data", JSON.stringify(todos));
  }, [todos]);

  const filteredTodos = todos.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  const handleAddTodo = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const text = formData.get("todoText").trim();
    
    if (!text) return;
    
    dispatch({ type: "ADD", payload: { text, priority } });
    e.target.reset(); // Clears the input field
    setPriority("Medium"); // Reset priority to default
  };

  return (
    <div style={styles.container}>
    
        <strong style={{
        fontFamily: "Bree Serif", 
        color: "#9566ca", 
        fontSize: "18px", 
        textAlign: "center",
        marginBottom: "15px"
      }}>
        Task 1
      </strong>
      <header style={styles.header}>
        <h1 style={styles.title}>Tasks / Todos</h1>
      </header>
      
      <form onSubmit={handleAddTodo} style={styles.form}>
        <input 
          name="todoText" 
          placeholder="What needs to be done?" 
          style={styles.input} 
          required 
        />
        <select 
          value={priority} 
          onChange={(e) => setPriority(e.target.value)}
          style={styles.select}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button type="submit" style={styles.addBtn}>Add</button>
      </form>

      <FilterControls setFilter={setFilter} currentFilter={filter} />

      <div style={styles.list}>
        {filteredTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
        ))}
        {filteredTodos.length === 0 && (
          <p style={styles.emptyMsg}>No tasks found in this category.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: '500px', margin: '40px auto', padding: '25px', backgroundColor: '#ffffff', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', fontFamily: 'Inter, system-ui, sans-serif' },
  header: { textAlign: 'center', marginBottom: '25px' },
  title: { margin: 0, color: '#1a1a1a', fontSize: '24px' },
  subtitle: { color: '#666', fontSize: '14px', marginTop: '5px' },
  form: { display: 'flex', gap: '8px', marginBottom: '25px' },
  input: { flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '14px' },
  select: { padding: '10px', borderRadius: '8px', border: '1px solid #e0e0e0', backgroundColor: '#f9f9f9', cursor: 'pointer' },
  addBtn: { padding: '10px 20px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
  list: { display: 'flex', flexDirection: 'column', gap: '12px' },
  emptyMsg: { textAlign: 'center', color: '#999', marginTop: '20px', fontSize: '14px' }
};
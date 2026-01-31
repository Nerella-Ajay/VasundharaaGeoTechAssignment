import { FaCheckCircle, FaTrash } from "react-icons/fa";

const priorityStyles = {
  High: { border: '#fee2e2', text: '#b91c1c' },
  Medium: { border: '#fef3c7', text: '#b45309' },
  Low: { border: '#dcfce7', text: '#15803d' },
};

export default function TodoItem({ todo, dispatch }) {
  const colors = priorityStyles[todo.priority];

  return (
    <div style={{
      ...styles.card,
      backgroundColor: todo.done ? "#fbfbfb" : "white",
      borderLeft: `6px solid ${colors.text}`
    }}>
      <div style={styles.leftSide}>
        <input 
          type="checkbox" 
          checked={todo.done} 
          onChange={() => dispatch({ type: "TOGGLE", payload: todo.id })}
          style={styles.checkbox}
        />
        <div style={styles.textGroup}>
        <FaCheckCircle style={{ color: todo.done ? "green" : "gray" }} />
          <span style={{ 
            ...styles.todoText,
            textDecoration: todo.done ? "line-through" : "none",
            color: todo.done ? "#adb5bd" : "#212529"
          }}>
            {todo.text}
          </span>
          <span style={{ ...styles.priorityTag, color: colors.text }}>
            {todo.priority}
          </span>
        </div>
      </div>
      <button 
        onClick={() => dispatch({ type: "DELETE", payload: todo.id })}
        style={styles.deleteBtn}
        aria-label="Delete task"
      >
        <FaTrash style={{ color: "red" }} />
      </button>
    </div>
  );
}

const styles = {
  card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'transform 0.1s' },
  leftSide: { display: 'flex', alignItems: 'center', gap: '15px' },
  checkbox: { width: '20px', height: '20px', cursor: 'pointer', accentColor: '#4f46e5' },
  textGroup: { display: 'flex', flexDirection: 'column' },
  todoText: { fontSize: '15px', fontWeight: '500' },
  priorityTag: { fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '2px' },
  deleteBtn: { backgroundColor: 'transparent', color: '#ff4d4f', border: 'none', cursor: 'pointer', padding: '5px 10px', fontSize: '16px', fontWeight: 'bold' }
};
export default function FilterControls({ setFilter, currentFilter }) {
  const options = ["all", "active", "completed"];

  return (
    <div style={styles.wrapper}>
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => setFilter(opt)}
          style={{
            ...styles.btn,
            backgroundColor: currentFilter === opt ? "#4f46e5" : "#f1f3f5",
            color: currentFilter === opt ? "white" : "#495057",
            fontWeight: currentFilter === opt ? "600" : "400",
          }}
        >
          {opt.charAt(0).toUpperCase() + opt.slice(1)}
        </button>
      ))}
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '25px', padding: '5px', backgroundColor: '#f8f9fa', borderRadius: '12px' },
  btn: { padding: '8px 18px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', textTransform: 'capitalize', transition: 'all 0.2s ease' }
};
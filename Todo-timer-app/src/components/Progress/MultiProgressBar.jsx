import { useState } from "react";

function ProgressBar() {
  const [values, setValues] = useState([20, 40, 60]);

  // Clamp value between 0–100
  const normalize = value => {
    if (value < 0) return 0;
    if (value > 100) return 100;
    return value;
  };

  const handleChange = (index, value) => {
    const updated = [...values];
    updated[index] = normalize(Number(value));
    setValues(updated);
  };

  // Main progress value (average)
  const mainValue =
    values.reduce((sum, v) => sum + v, 0) / values.length;

  const getColor = value => {
    if (value < 40) return "#ef4444"; // Red
    if (value > 70) return "#22c55e"; // Green
    return "#f59e0b"; // Orange
  };

  return (
    <div style={{
      border: "1px solid #e5e7eb", 
      padding: "20px", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      margin: "10px",
      borderRadius: "16px",
      backgroundColor: "#ffffff",
      fontFamily: "sans-serif"
    }}>
      <strong style={{
        fontFamily: "Bree Serif", 
        color: "#9566ca", 
        fontSize: "18px", 
        textAlign: "center",
        marginBottom: "15px"
      }}>
        Task 3
      </strong>

      <div style={{ 
        width: "100%",
        maxWidth: "400px", 
        backgroundColor: "#7ba0c6", 
        borderRadius: "14px", 
        border: "1px solid #4b5563", 
        padding: "25px",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
      }}>
        <h2 style={{ 
          margin: "0 0 20px 0", 
          textAlign: "center", 
          color: "#ffffff",
          fontSize: "22px" 
        }}>
          Dynamic Progress Bar
        </h2>

        {/* INPUTS */}
        <div style={{ marginBottom: "25px" }}>
          <p style={{ fontSize: "12px", color: "#f3f4f6", marginBottom: "8px", fontWeight: "bold" }}>ADJUST VALUES (0-100)</p>
          {values.map((val, i) => (
            <input
              key={i}
              type="number"
              value={val}
              min="0"
              max="100"
              onChange={e => handleChange(i, e.target.value)}
              style={{ 
                width: "100%", 
                marginBottom: "10px", 
                border: "none", 
                borderRadius: "8px", 
                boxSizing: "border-box", 
                fontSize: "15px", 
                padding: "10px 12px",
                outline: "none",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                fontWeight: "600",
                color: "#1f2937"
              }}
            />
          ))}
        </div>

        {/* MAIN BAR SECTION */}
        <div style={{ marginBottom: "20px", padding: "15px", backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "10px" }}>
          <label style={{ display: "block", fontSize: "14px", color: "white", fontWeight: "bold", marginBottom: "8px" }}>
            Total Progress: {Math.round(mainValue)}%
          </label>
          <div style={{ width: "100%", height: "12px", backgroundColor: "rgba(0,0,0,0.2)", borderRadius: "10px", overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                transition: "width 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                width: `${mainValue}%`,
                backgroundColor: getColor(mainValue),
                boxShadow: "0 0 10px rgba(0,0,0,0.1)"
              }}
            />
          </div>
        </div>

        {/* SUB BARS SECTION */}
        <p style={{ fontSize: "12px", color: "#f3f4f6", marginBottom: "10px", fontWeight: "400px" }}>INDIVIDUAL BREAKDOWN</p>
        {values.map((val, i) => (
          <div key={i} style={{ 
            width: "100%", 
            height: "8px", 
            backgroundColor: "rgba(0,0,0,0.15)", 
            borderRadius: "8px", 
            overflow: "hidden", 
            marginBottom: "10px" 
          }}>
            <div
              style={{
                height: "100%",
                transition: "width 0.4s ease",
                width: `${val}%`,
                backgroundColor: getColor(val)
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgressBar;
import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "advanced_timer";

function CountdownTimer() {
  const [inputTime, setInputTime] = useState(10);
  const [timeLeft, setTimeLeft] = useState(10);
  const [status, setStatus] = useState("idle"); 

  const intervalRef = useRef(null);
  const endTimeRef = useRef(null);

  /* Load from localStorage */
  useEffect(() => {
    const savedString = localStorage.getItem(STORAGE_KEY);
    if (!savedString) return;

    try {
      const saved = JSON.parse(savedString);
      const { endTime, status, timeLeft } = saved;

      if (status === "running") {
        const remaining = endTime - Date.now();
        if (remaining > 0) {
          endTimeRef.current = endTime;
          setTimeLeft(remaining);
          setStatus("running");
        } else {
          setTimeLeft(0);
          setStatus("completed");
        }
      } else {
        setTimeLeft(timeLeft);
        setStatus(status);
      }
    } catch (e) {
      console.error("Error loading timer state", e);
    }
  }, []);

  /* Timer Effect */
  useEffect(() => {
    if (status !== "running") return;

    intervalRef.current = setInterval(() => {
      const remaining = endTimeRef.current - Date.now();

      if (remaining <= 0) {
        clearInterval(intervalRef.current);
        setTimeLeft(0);
        setStatus("completed");
        localStorage.removeItem(STORAGE_KEY);
      } else {
        setTimeLeft(remaining);
      }
    }, 50);

    return () => clearInterval(intervalRef.current);
  }, [status]);

  /* Persist State */
  useEffect(() => {
    if (status === "idle") return;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        endTime: endTimeRef.current,
        timeLeft,
        status
      })
    );
  }, [timeLeft, status]);

  /* Controls */
  const startTimer = () => {
    endTimeRef.current = Date.now() + inputTime * 1000;
    setTimeLeft(inputTime * 1000);
    setStatus("running");
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    setStatus("paused");
  };

  const resumeTimer = () => {
    endTimeRef.current = Date.now() + timeLeft;
    setStatus("running");
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    localStorage.removeItem(STORAGE_KEY);
    setTimeLeft(inputTime * 1000);
    setStatus("idle");
  };

  const formatTime = ms => (ms / 1000).toFixed(2);

  
  return (
    <div style={{
      background: "#ffffff", 
      display: "flex", 
      flexDirection: "column", 
      padding: "20px", 
      alignItems: "center", 
      border: "1px solid #afafb7", 
      margin: "10px",
      borderRadius: "12px",
      fontFamily: "sans-serif"
    }}>
      <strong style={{fontFamily: "Bree Serif", color: "#9566ca", fontSize: "18px", marginBottom: "10px"}}>Task 4</strong>
      
      <section style={{ 
        maxWidth: "350px", 
        width: "100%",
        background: "linear-gradient(135deg, #0120fd, #21fdc0, #12cd44)", 
        padding: "25px", 
        borderRadius: "16px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
        textAlign: "center",
        color: "white"
      }}>
        <h2 style={{margin: "0 0 15px 0", fontSize: "22px", fontWeight: "bold"}}>Timer</h2>

        {/* Input Field */}
        <div style={{marginBottom: "20px"}}>
          <label style={{display: "block", fontSize: "12px", marginBottom: "5px", fontWeight: "600"}}>SET SECONDS</label>
          <input
            type="number"
            min="1"
            value={inputTime}
            disabled={status === "running"}
            onChange={e => setInputTime(Math.max(1, Number(e.target.value)))}
            style={{ 
              boxSizing: "border-box", 
              padding: '10px', 
              borderRadius: "8px", 
              fontSize: "16px",
              border: "none",
              width: "100px",
              textAlign: "center",
              fontWeight: "bold",
              outline: "none",
              backgroundColor: status === "running" ? "rgba(255,255,255,0.5)" : "white"
            }}
          />
        </div>

        {/* Time Display */}
        <div style={{
          background: "rgba(0,0,0,0.2)", 
          padding: "15px", 
          borderRadius: "12px", 
          marginBottom: "15px"
        }}>
          <h3 style={{margin: 0, fontSize: "36px", fontFamily: "monospace"}}>{formatTime(timeLeft)}</h3>
          <span style={{fontSize: "12px", opacity: 0.8}}>SECONDS REMAINING</span>
        </div>

        {/* Status Badge */}
        <div style={{marginBottom: "20px"}}>
          <span style={{
            fontSize: "12px", 
            background: "white", 
            color: "#333", 
            padding: "4px 12px", 
            borderRadius: "20px",
            fontWeight: "bold",
            textTransform: "uppercase"
          }}>
            {status}
          </span>
        </div>

        {status === "completed" && (
          <p style={{margin: "0 0 15px 0", fontWeight: "bold", fontSize: "18px", color: "#fff"}}>Time’s up! </p>
        )}

        {/* Controls Grid */}
        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          {status === "idle" && (
            <button 
              onClick={startTimer}
              style={{flex: 1, padding: "12px", border: "none", borderRadius: "8px", background: "white", color: "#0120fd", fontWeight: "bold", cursor: "pointer"}}
            >
              Start
            </button>
          )}

          {status === "running" && (
            <button 
              onClick={pauseTimer}
              style={{flex: 1, padding: "12px", border: "none", borderRadius: "8px", background: "#ffcc00", color: "#333", fontWeight: "bold", cursor: "pointer"}}
            >
              Pause
            </button>
          )}

          {status === "paused" && (
            <button 
              onClick={resumeTimer}
              style={{flex: 1, padding: "12px", border: "none", borderRadius: "8px", background: "#21fdc0", color: "#004d3b", fontWeight: "bold", cursor: "pointer"}}
            >
              Resume
            </button>
          )}

          <button 
            onClick={resetTimer}
            style={{flex: 1, padding: "12px", border: "none", borderRadius: "8px", background: "rgba(255,255,255,0.2)", color: "white", fontWeight: "bold", cursor: "pointer"}}
          >
            Reset
          </button>
        </div>
      </section>
    </div>
  );
}

export default CountdownTimer;
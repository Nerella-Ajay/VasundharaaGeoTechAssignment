import { useState } from "react";

const data = ["React", "JavaScript", "HTML", "CSS", "NodeJS"];

function SearchList() {
  const [query, setQuery] = useState("");

  // Filter data based on query (case-insensitive)
  const filteredData = data.filter(item =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  // Highlight all occurrences of query
  const highlightText = (text, query) => {
    if (!query) return text;

    const regex = new RegExp(`(${query})`, "gi");
    return text.split(regex).map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <strong key={index} style={{ color: "#ffffff", backgroundColor: "#2563eb", padding: "0 2px", borderRadius: "2px" }}>
          {part}
        </strong>
      ) : (
        part
      )
    );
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

      {/* Title */}
      <strong style={{
        fontFamily: "Bree Serif", 
        fontSize: "18px", 
        color: "#45246a", 
        marginBottom: "15px"
      }}>
        Task 5
      </strong>

      <section style={{ 
        background: "linear-gradient(135deg, #c1432d, #90c0ae, #d2c341, #2cd431)", 
        width: "100%",
        maxWidth: "320px", 
        margin: "0 auto", 
        borderRadius: "16px",
        padding: "25px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        color: "white"
      }}>
        <h2 style={{ 
          margin: "0 0 20px 0", 
          textAlign: "center", 
          fontSize: "22px",
          textShadow: "1px 1px 2px rgba(0,0,0,0.2)" 
        }}>Search List</h2>

        {/* Input Container */}
        <div style={{ position: "relative", marginBottom: "15px" }}>
          <input
            placeholder="Search technology..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "12px 15px",
              boxSizing: "border-box",
              fontSize: "15px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              color: "#333",
              boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)"
            }}
          />
        </div>

        {/* Result Count Badge */}
        {query && (
          <p style={{ 
            fontSize: "13px", 
            textAlign: "center", 
            margin: "0 0 15px 0",
            backgroundColor: "rgba(0,0,0,0.2)",
            padding: "4px 8px",
            borderRadius: "20px",
            display: "inline-block",
            width: "100%",
            boxSizing: "border-box"
          }}>
            {filteredData.length} result
            {filteredData.length !== 1 && "s"} found
          </p>
        )}

        {/* List / No Results */}
        <ul style={{ 
          listStyle: "none", 
          padding: 0, 
          margin: 0,
          backgroundColor: "rgba(255,255,255,0.1)",
          borderRadius: "10px",
          overflow: "hidden"
        }}>
          {filteredData.length === 0 && query ? (
            <li style={{ padding: "12px", textAlign: "center", fontStyle: "italic" }}>
              No matches found
            </li>
          ) : (
            filteredData.map((item, idx) => (
              <li key={item} style={{ 
                padding: "12px 15px", 
                borderBottom: idx !== filteredData.length - 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
                fontSize: "16px",
                display: "flex",
                alignItems: "center"
              }}>
                <span style={{ 
                  width: "8px", 
                  height: "8px", 
                  backgroundColor: "white", 
                  borderRadius: "50%", 
                  marginRight: "10px",
                  opacity: 0.7 
                }}></span>
                {highlightText(item, query)}
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}

export default SearchList;
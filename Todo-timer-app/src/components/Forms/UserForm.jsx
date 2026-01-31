import { useState } from "react";

function UserForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    id: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const isValidEmail = email =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(form.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!form.id) newErrors.id = "ID is required";
    if (!form.password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData(form);
    setForm({ name: "", email: "", id: "", password: "" });
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div style={{
      background: "#f3f4f6", 
      display: "flex", 
      flexDirection: "column", 
      padding: "20px", 
      alignItems: "center", 
      border: "1px solid #afafb7", 
      margin: "10px",
      borderRadius: "12px",
      fontFamily: "sans-serif"
    }}>
      <strong style={{fontFamily: "Bree Serif", color: "#9566ca", fontSize: "18px", marginBottom: "15px"}}>Task 2</strong>

      <section style={{
        width: "100%",
        maxWidth: "400px", 
        padding: "30px", 
        borderRadius: "24px", 
        background: "#ffffff",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
      }}>

        <h2 style={{
          fontSize: "24px", 
          fontWeight: "bold", 
          textAlign: "center", 
          color: "#4f46e5", 
          marginBottom: "25px",
          marginTop: 0
        }}>
          User Registration
        </h2>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>

          {/* Name */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              style={{
                padding: "12px 16px", 
                borderRadius: "10px", 
                border: errors.name ? "2px solid #ef4444" : "1px solid #d1d5db",
                fontSize: "15px",
                outline: "none"
              }}
            />
            {errors.name && <span style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.name}</span>}
          </div>

          {/* Email */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <input
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              style={{
                padding: "12px 16px", 
                borderRadius: "10px", 
                border: errors.email ? "2px solid #ef4444" : "1px solid #d1d5db",
                fontSize: "15px",
                outline: "none"
              }}
            />
            {errors.email && <span style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.email}</span>}
          </div>

          {/* ID */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <input
              name="id"
              placeholder="Employee / Student ID"
              value={form.id}
              onChange={handleChange}
              style={{
                padding: "12px 16px", 
                borderRadius: "10px", 
                border: errors.id ? "2px solid #ef4444" : "1px solid #d1d5db",
                fontSize: "15px",
                outline: "none"
              }}
            />
            {errors.id && <span style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.id}</span>}
          </div>

          {/* Password */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                style={{
                  flex: 1,
                  padding: "12px 16px", 
                  borderRadius: "10px", 
                  border: errors.password ? "2px solid #ef4444" : "1px solid #d1d5db",
                  fontSize: "15px",
                  outline: "none"
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(p => !p)}
                style={{
                  padding: "0 15px",
                  borderRadius: "10px",
                  border: "1px solid #4f46e5",
                  background: "transparent",
                  color: "#4f46e5",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "13px"
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && <span style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}>{errors.password}</span>}
          </div>

          <button
            type="submit"
            style={{
              marginTop: "10px",
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              background: "linear-gradient(to right, #4f46e5, #9333ea)",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 4px 6px rgba(79, 70, 229, 0.2)"
            }}
          >
            Create Account
          </button>
        </form>

        {submittedData && (
          <div style={{
            marginTop: "25px", 
            padding: "15px", 
            backgroundColor: "#f5f3ff", 
            borderRadius: "12px", 
            border: "1px solid #ddd6fe"
          }}>
            <h3 style={{ fontSize: "14px", color: "#4f46e5", marginTop: 0, marginBottom: "10px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Successfully! Data Created:
            </h3>
            <div style={{ fontSize: "14px", color: "#1f2937", lineHeight: "1.6" }}>
              <div><strong>Name:</strong> {submittedData.name}</div>
              <div><strong>Email:</strong> {submittedData.email}</div>
              <div><strong>ID:</strong> {submittedData.id}</div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default UserForm;
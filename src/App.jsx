import { useState } from "react";

export default function App() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  // Handle Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h1>Student Registration</h1>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="box">
          <h2>Step 1: Enter Details</h2>

          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />

          <button className="next-btn" onClick={() => setStep(2)}>
            Next
          </button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="box">
          <h2>Step 2: Summary</h2>

          <p><strong>Name:</strong> {form.name}</p>
          <p><strong>Email:</strong> {form.email}</p>

          <button className="back-btn" onClick={() => setStep(1)}>
            Back
          </button>
        </div>
      )}
    </div>
  );
}

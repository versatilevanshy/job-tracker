import { useState, useEffect } from "react";

function App() {
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const deleteApplication = (indexToDelete) => {
    const updatedApplications = applications.filter(
      (_, index) => index !== indexToDelete
    );
    setApplications(updatedApplications);
  };

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedApplications = localStorage.getItem("applications");
    if (savedApplications) {
      setApplications(JSON.parse(savedApplications));
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(
      "applications",
      JSON.stringify(applications)
    );
  }, [applications, loaded]);

  const getStatusColor = (status) => {
    if (status === "Applied") return "#6b7280";
    if (status === "Interview") return "#f59e0b";
    if (status === "Offer") return "#16a34a";
    if (status === "Rejected") return "#dc2626";
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "650px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        Job Application Tracker
      </h1>

      {/* FORM */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          style={{ flex: "1", padding: "8px" }}
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ flex: "1", padding: "8px" }}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Offer">Offer</option>
        </select>

        <button
          onClick={() => {
            setApplications([
              ...applications,
              { company, role, status },
            ]);

            setCompany("");
            setRole("");
            setStatus("Applied");
          }}
          style={{
            padding: "8px 14px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Add Application
        </button>
      </div>

      {/* LIST */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {applications.map((app, index) => (
          <li
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              marginBottom: "10px",
              border: "1px solid #d1d5db",
            }}
          >
            <div>
              <strong>{app.company}</strong> – {app.role}{" "}
              <span
                style={{
                  color: getStatusColor(app.status),
                  fontWeight: "bold",
                }}
              >
                ({app.status})
              </span>
            </div>

            <button
              onClick={() => deleteApplication(index)}
              style={{
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                padding: "6px 10px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

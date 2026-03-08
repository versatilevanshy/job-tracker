import { useState, useContext } from "react";
import { JobContext } from "../context/JobContext";

function AddJob() {

  const { addJob } = useContext(JobContext);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const handleSubmit = (e) => {
    e.preventDefault();

    addJob({
      id: Date.now().toString(),
      company,
      role,
      status
    });

    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  return (

    <div className="page">

      <h1>Add Job</h1>

      <form className="job-form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e)=>setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e)=>setRole(e.target.value)}
        />

        <select
          value={status}
          onChange={(e)=>setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button type="submit">Add Application</button>

      </form>

    </div>

  );
}

export default AddJob;
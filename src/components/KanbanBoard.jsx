import { useContext } from "react";
import { JobContext } from "../context/JobContext";

function KanbanBoard() {

  const { jobs } = useContext(JobContext);

  const columns = {
    Applied: jobs.filter(j => j.status === "Applied"),
    Interview: jobs.filter(j => j.status === "Interview"),
    Offer: jobs.filter(j => j.status === "Offer"),
    Rejected: jobs.filter(j => j.status === "Rejected")
  };

  return (

    <div className="kanban">

      {Object.keys(columns).map(status => (

        <div key={status} className="kanban-column">

          <h3>{status}</h3>

          {columns[status].map(job => (

            <div key={job.id} className="kanban-card">
              <strong>{job.company}</strong>
              <p>{job.role}</p>
            </div>

          ))}

        </div>

      ))}

    </div>

  );
}

export default KanbanBoard;
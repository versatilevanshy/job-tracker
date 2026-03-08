import { useContext } from "react";
import { JobContext } from "../context/JobContext";

import StatsCard from "../components/StatsCard";
import JobCard from "../components/JobCard";
import ApplicationChart from "../components/ApplicationChart";

function Dashboard() {

  const { jobs } = useContext(JobContext);

  const applied = jobs.filter(j => j.status === "Applied").length;
  const interview = jobs.filter(j => j.status === "Interview").length;
  const offer = jobs.filter(j => j.status === "Offer").length;
  const rejected = jobs.filter(j => j.status === "Rejected").length;

  return (

    <div className="page">

      <h1>Dashboard</h1>

      {/* Stats */}

      <div className="stats-grid">

        <StatsCard
          number={jobs.length}
          label="Applications"
        />

        <StatsCard
          number={interview}
          label="Interviews"
        />

        <StatsCard
          number={offer}
          label="Offers"
        />

        <StatsCard
          number={rejected}
          label="Rejected"
        />

      </div>

      {/* Chart */}

      <ApplicationChart jobs={jobs} />

      {/* Recent Applications */}

      <h2 style={{marginTop:"40px"}}>Recent Applications</h2>

      <div className="job-list">

        {jobs.length === 0 && (
          <p>No job applications added yet.</p>
        )}

        {jobs.slice(-4).map((job)=>(
          <JobCard key={job.id} job={job}/>
        ))}

      </div>

    </div>

  );

}

export default Dashboard;
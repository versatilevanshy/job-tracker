function JobCard({ job }) {
  return (
    <div className="job-card">

      <h3>{job.company}</h3>

      <p>{job.role}</p>

      <span className={`status ${job.status}`}>
        {job.status}
      </span>

    </div>
  );
}

export default JobCard;
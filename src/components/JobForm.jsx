function JobForm() {
  return (
    <form className="job-form">
      <input type="text" placeholder="Company Name" />
      <input type="text" placeholder="Job Role" />

      <select>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <button>Add Job</button>
    </form>
  );
}

export default JobForm;
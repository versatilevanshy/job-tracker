import { createContext, useState } from "react";

export const JobContext = createContext();

export function JobProvider({ children }) {

  const [jobs, setJobs] = useState([]);

  const addJob = (job) => {
    setJobs([...jobs, job]);
  };

  return (
    <JobContext.Provider value={{ jobs, addJob }}>
      {children}
    </JobContext.Provider>
  );
}
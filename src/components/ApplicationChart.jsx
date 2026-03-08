import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function ApplicationChart({ jobs }) {

  const applied = jobs.filter(j => j.status === "Applied").length;
  const interview = jobs.filter(j => j.status === "Interview").length;
  const offer = jobs.filter(j => j.status === "Offer").length;
  const rejected = jobs.filter(j => j.status === "Rejected").length;

  const data = {
    labels: ["Applied", "Interview", "Offer", "Rejected"],
    datasets: [
      {
        data: [applied, interview, offer, rejected],
        backgroundColor: [
          "#3b82f6",
          "#f59e0b",
          "#16a34a",
          "#ef4444"
        ]
      }
    ]
  };

  return (
    <div style={{maxWidth:"400px", marginTop:"30px"}}>
      <Pie data={data}/>
    </div>
  );
}

export default ApplicationChart;
import { useEffect, useState } from "react";
import axios from "axios";
import SystemCard from "./SystemCard";

function Dashboard() {
  const [system, setSystem] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/system", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setSystem(response.data.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  if (!system) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <SystemCard
          title="Hostname"
          value={system.hostname}
        />

        <SystemCard
          title="Platform"
          value={system.platform}
        />

        <SystemCard
          title="Architecture"
          value={system.architecture}
        />

        <SystemCard
          title="Uptime"
          value={system.uptime}
        />

        <SystemCard
          title="Firewall Status"
          value={system.firewall}
        />

        <SystemCard
          title="IP Address"
          value={system.ipAddress}
        />
      </div>

      <div>
        <h2>Recent System Logs</h2>

        <pre>
          {system.logs}
        </pre>
      </div>
<div>
  <h2>Security Recommendations</h2>

  <ul>
    {system.recommendations.map((recommendation, index) => (
      <li key={index}>
        {recommendation}
      </li>
    ))}
  </ul>
</div>
    </div>
  );
}

export default Dashboard;

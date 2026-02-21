import { useQuery } from "@tanstack/react-query";
import { Chart } from "react-google-charts";
import "../../../src/styles/dashboard.css";

const Overview = () => {
  const { data: articles = [] } = useQuery({
    queryKey: ["allArticlesAdmin"],
    queryFn: () => {
      const token = localStorage.getItem("token");
      return fetch("https://assignment-12-server-wk0d.onrender.com/articles/all", {
        headers: { authorization: `Bearer ${token}` }
      }).then(res => res.json());
    }
  });

  const publisherMap = {};
  articles.forEach(article => {
    publisherMap[article.publisher] = (publisherMap[article.publisher] || 0) + 1;
  });

  const pieData = [
    ["Publisher", "Articles"],
    ...Object.entries(publisherMap)
  ];

  const barData = [
    ["Status", "Count"],
    ["Approved", articles.filter(a => a.status === "approved").length],
    ["Pending", articles.filter(a => a.status === "pending").length],
    ["Declined", articles.filter(a => a.status === "declined").length]
  ];

  const premiumData = [
    ["Type", "Count"],
    ["Premium", articles.filter(a => a.isPremium).length],
    ["Normal", articles.filter(a => !a.isPremium).length]
  ];

  return (
    <div className="dashboard-overview">
      <h2>Dashboard Overview</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "25px" }}>
        <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 3px 15px rgba(0,0,0,0.1)" }}>
          <h3 style={{ marginBottom: "15px", color: "#1a1a2e" }}>Articles by Publisher</h3>
          <Chart
            chartType="PieChart"
            data={pieData}
            options={{ title: "Publisher Distribution", is3D: true }}
            width="100%"
            height="300px"
          />
        </div>
        <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 3px 15px rgba(0,0,0,0.1)" }}>
          <h3 style={{ marginBottom: "15px", color: "#1a1a2e" }}>Articles by Status</h3>
          <Chart
            chartType="BarChart"
            data={barData}
            options={{ title: "Article Status", colors: ["#e63946"] }}
            width="100%"
            height="300px"
          />
        </div>
        <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 3px 15px rgba(0,0,0,0.1)", gridColumn: "1/-1" }}>
          <h3 style={{ marginBottom: "15px", color: "#1a1a2e" }}>Premium vs Normal Articles</h3>
          <Chart
            chartType="ColumnChart"
            data={premiumData}
            options={{ title: "Article Types", colors: ["#1a1a2e", "#e63946"] }}
            width="100%"
            height="300px"
          />
        </div>
      </div>
    </div>
  );
};

export default Overview;
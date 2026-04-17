import { useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Label
} from "recharts";

function App() {
  const [data, setData] = useState([]);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState([]);

  const uploadFile = async (e) => {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    const res = await axios.post("https://ai-dashboard-backend-7ns9.onrender.com/upload", formData);
    setData(res.data);
  };

  const runQuery = async () => {
    const res = await axios.post("https://ai-dashboard-backend-7ns9.onrender.com/query", { query });
    setResult(res.data.result);
  };

  // 🔥 AUTO DETECT
  let xKey = "";
  let yKey = "";

  if (data.length > 0) {
    const keys = Object.keys(data[0]);

    xKey = keys.find((key) => isNaN(data[0][key]));
    yKey = keys.find((key) => !isNaN(data[0][key]));
  }

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Data Insights Dashboard</h1>

      <p>Upload your dataset and analyze automatically</p>

      <input type="file" onChange={uploadFile} />

      <br /><br />

      <input
        placeholder="e.g. top 3"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "5px", width: "300px" }}
      />

      <button
        onClick={runQuery}
        style={{ marginLeft: "10px", padding: "6px 12px" }}
      >
        Analyze
      </button>

      {/* TABLE */}
      {data.length > 0 && (
        <>
          <h3>Dataset Preview</h3>

          <table border="1" style={{ margin: "auto", marginTop: "10px" }}>
            <thead>
              <tr>
                {Object.keys(data[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  {Object.keys(row).map((key) => (
                    <td key={key}>{row[key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* CHART */}
      {result.length > 0 && xKey && yKey && (
        <>
          <h3 style={{ marginTop: "20px" }}>Insights</h3>

          <BarChart width={600} height={300} data={result}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey={xKey} tick={{ fontSize: 10 }}>
              <Label value={xKey} position="insideBottom" offset={-5} />
            </XAxis>

            <YAxis>
              <Label
                value={yKey}
                angle={-90}
                position="insideLeft"
                style={{ textAnchor: "middle" }}
              />
            </YAxis>

            <Tooltip />
            <Bar dataKey={yKey} fill="#16a34a" />
          </BarChart>
        </>
      )}
    </div>
  );
}

export default App;
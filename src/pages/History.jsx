import { useEffect, useState } from "react";
import { getHistory } from "../services/api";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    getHistory().then((res) => setHistory(res.data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4">Scan History</h2>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Time</th>
            <th className="border p-2">Product</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item, i) => (
            <tr key={i} className="text-center">
              <td className="border p-2">{item.time}</td>
              <td className="border p-2">{item.product}</td>
              <td className="border p-2">{item.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

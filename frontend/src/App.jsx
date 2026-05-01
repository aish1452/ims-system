import { useEffect, useState } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
});

function App() {
  const [incidents, setIncidents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [rca, setRca] = useState('');

  // 🔥 Fetch data safely
  const fetchData = async () => {
    try {
      const res = await api.get('/dashboard');
      console.log("INCIDENTS:", res.data);
      setIncidents(res.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchData();

    // 🔁 Auto refresh every 3 sec
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  // 🔥 Handle state update
  const handleUpdate = async () => {
    if (!selected) return;

    try {
      await api.put(`/workitem/${selected.id}/state`, {
        rca: { root_cause: rca },
      });

      alert('Updated!');
      setRca('');

      const res = await api.get('/dashboard');
      setIncidents(res.data || []);

      const updated = res.data.find(i => i.id === selected.id);
      if (updated) setSelected(updated);

    } catch (err) {
      alert(err.response?.data?.error || 'Error updating');
    }
  };

  return (
    <div style={{ display: 'flex', padding: '20px', color: 'white', background: '#121212', minHeight: '100vh' }}>
      
      {/* LEFT PANEL */}
      <div style={{ width: '40%' }}>
        <h1>Dashboard</h1>

        {!incidents || incidents.length === 0 ? (
          <p>No incidents found</p>
        ) : (
          incidents.map((i) => (
            <div
              key={i.id}
              onClick={() => setSelected(i)}
              style={{
                border: '1px solid #444',
                padding: '15px',
                margin: '10px',
                cursor: 'pointer',
                background:
                  selected?.id === i.id
                    ? '#444'
                    : i.status === 'OPEN'
                    ? '#2a2a2a'
                    : i.status === 'RESOLVED'
                    ? '#3a2a00'
                    : '#1a1a1a',
              }}
            >
              <h3>{i.component_id || "UNKNOWN"}</h3>
              <p>Status: {i.status}</p>
              <p>
                Created:{" "}
                {i.created_at
                  ? new Date(i.created_at).toLocaleString()
                  : "N/A"}
              </p>
            </div>
          ))
        )}
      </div>

      {/* RIGHT PANEL */}
      <div style={{ width: '60%', padding: '20px' }}>
        {selected ? (
          <>
            <h2>{selected.component_id || "UNKNOWN"}</h2>
            <p>Status: {selected.status}</p>
            <p>MTTR: {selected.mttr ?? 'N/A'} sec</p>

            <textarea
              value={rca}
              onChange={(e) => setRca(e.target.value)}
              placeholder="Enter RCA..."
              style={{
                width: '100%',
                height: '120px',
                marginTop: '10px',
                padding: '10px'
              }}
            />

            <button
              onClick={handleUpdate}
              style={{
                marginTop: '10px',
                padding: '10px 15px',
                cursor: 'pointer'
              }}
            >
              Move to Next State →
            </button>
          </>
        ) : (
          <p>Select an incident to view details</p>
        )}
      </div>
    </div>
  );
}

export default App;
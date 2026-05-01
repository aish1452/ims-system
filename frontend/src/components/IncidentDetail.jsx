import { useState } from 'react';
import { updateState } from '../api';

export default function IncidentDetail({ incident, refresh }) {
  const [rca, setRca] = useState('');

  const handleUpdate = async () => {
    try {
      await updateState(incident.id, {
        rca: { root_cause: rca }
      });
      alert('Updated!');
      refresh();
    } catch (err) {
      alert(err.response?.data?.error || 'Error');
    }
  };

  return (
    <div>
      <h2>{incident.component_id}</h2>
      <p>Status: {incident.status}</p>

      <textarea
        placeholder="Enter RCA..."
        value={rca}
        onChange={(e) => setRca(e.target.value)}
        style={{ width: '100%', height: '80px' }}
      />

      <button onClick={handleUpdate}>
        Next State →
      </button>
    </div>
  );
}
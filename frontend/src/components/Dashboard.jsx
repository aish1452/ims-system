import { useEffect, useState } from 'react';
import { getDashboard } from '../api';
import IncidentCard from './IncidentCard';
import IncidentDetail from './IncidentDetail';

export default function Dashboard() {
  const [incidents, setIncidents] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetchData = async () => {
    const res = await getDashboard();
    setIncidents(res.data);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000); // auto refresh
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      
      {/* Left: List */}
      <div style={{ width: '40%' }}>
        {incidents.map(i => (
          <IncidentCard
            key={i.id}
            incident={i}
            onClick={() => setSelected(i)}
          />
        ))}
      </div>

      {/* Right: Detail */}
      <div style={{ width: '60%' }}>
        {selected && (
          <IncidentDetail incident={selected} refresh={fetchData} />
        )}
      </div>

    </div>
  );
}
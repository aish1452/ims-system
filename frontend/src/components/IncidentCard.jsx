export default function IncidentCard({ incident, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        border: '1px solid #ddd',
        padding: '10px',
        marginBottom: '10px',
        cursor: 'pointer',
      }}
    >
      <h3>{incident.component_id}</h3>
      <p>Status: {incident.status}</p>
    </div>
  );
}
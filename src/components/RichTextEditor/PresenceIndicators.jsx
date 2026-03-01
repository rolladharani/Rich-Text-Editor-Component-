export default function PresenceIndicators() {
  const users = ["Current User", "Other User 1", "Other User 2"];

  return (
    <div style={{ marginTop: "12px", fontSize: "14px" }}>
      <strong>Active users:</strong>
      <ul style={{ marginTop: "6px" }}>
        {users.map((u) => (
          <li key={u}>{u}</li>
        ))}
      </ul>
    </div>
  );
}
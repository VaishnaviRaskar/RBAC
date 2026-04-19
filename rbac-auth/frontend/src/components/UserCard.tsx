export default function UserCard() {
  return (
    <div className="user-card">
      <div className="card-header">
        <span className="card-icon">👤</span>
        <h3 className="card-title">User Dashboard</h3>
      </div>
      <div className="card-content">
        <p>Welcome to your personal dashboard!</p>
        <p>You have access to user-level features and content.</p>
      </div>
    </div>
  );
}
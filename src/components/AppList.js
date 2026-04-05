function AppList({ apps, deleteApp, increaseUsage }) {
  return (
    <div>
      {apps.map(app => (
        <div 
          key={app.id} 
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            margin: "15px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            background: "white"
      }}
        >

          <h3>{app.name}</h3>
          <p>Category: {app.category}</p>
          <p>Version: {app.version}</p>
          <p>Usage: {app.usage || 0}</p>
          <p>Dependencies: {app.dependencies}</p>
          <p>Tags: {app.tags}</p>

          <button onClick={() => increaseUsage(app.id)}>
            Use App
          </button>

          <button onClick={() => deleteApp(app.id)}>
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}

export default AppList;
import React, { useState, useEffect } from "react";
import AddApp from "./components/AddApp";
import AppList from "./components/AppList";
import SearchFilter from "./components/SearchFilter";
import Analytics from "./components/Analytics";
import Recommendation from "./components/Recommendation";
import LiveLink from "./components/LiveLink";
import "./App.css";

const defaultApps = [
  { id:1, name:"AWS Lambda", category:"Compute", version:"2.0", dependencies:"IAM", tags:"Serverless", usage:0 },
  { id:2, name:"Amazon S3", category:"Storage", version:"3.1", dependencies:"IAM", tags:"Object Storage", usage:0 },
  { id:3, name:"AWS EC2", category:"Compute", version:"4.0", dependencies:"VPC", tags:"Virtual Machine", usage:0 },
  { id:4, name:"AWS IAM", category:"Security", version:"1.5", dependencies:"AWS Account", tags:"Access Control", usage:0 },
  { id:5, name:"AWS API Gateway", category:"Networking", version:"2.2", dependencies:"Lambda", tags:"API Management", usage:0 },
  { id:6, name:"Google Cloud Run", category:"Compute", version:"1.8", dependencies:"Docker", tags:"Container", usage:0 },
  { id:7, name:"Azure Virtual Machines", category:"Compute", version:"3.0", dependencies:"Azure Network", tags:"Virtual Server", usage:0 },
  { id:8, name:"Firebase Storage", category:"Storage", version:"2.4", dependencies:"Firebase Auth", tags:"File Storage", usage:0 },
  { id:9, name:"AWS SageMaker", category:"AI", version:"4.2", dependencies:"S3", tags:"Machine Learning", usage:0 },
  { id:10, name:"Amazon OpenSearch", category:"Search", version:"2.3", dependencies:"EC2", tags:"Log Analytics", usage:0 },
  { id:11, name:"Azure Blob Storage", category:"Storage", version:"2.1", dependencies:"Azure Account", tags:"Object Storage", usage:0 },
  { id:12, name:"Google Cloud Storage", category:"Storage", version:"1.9", dependencies:"Google Account", tags:"Cloud Storage", usage:0 },
  { id:13, name:"AWS CloudFront", category:"Networking", version:"3.2", dependencies:"S3", tags:"CDN", usage:0 },
  { id:14, name:"AWS DynamoDB", category:"Database", version:"2.7", dependencies:"IAM", tags:"NoSQL", usage:0 },
  { id:15, name:"Google BigQuery", category:"Analytics", version:"3.4", dependencies:"Cloud Storage", tags:"Data Analytics", usage:0 },
  { id:16, name:"Azure Functions", category:"Compute", version:"2.0", dependencies:"Azure Storage", tags:"Serverless", usage:0 },
  { id:17, name:"AWS RDS", category:"Database", version:"5.1", dependencies:"VPC", tags:"Relational DB", usage:0 },
  { id:18, name:"Google Kubernetes Engine", category:"Compute", version:"1.7", dependencies:"Docker", tags:"Container Orchestration", usage:0 },
  { id:19, name:"Azure Active Directory", category:"Security", version:"2.6", dependencies:"Azure Account", tags:"Identity Management", usage:0 },
  { id:20, name:"Firebase Hosting", category:"Hosting", version:"1.3", dependencies:"Firebase", tags:"Web Hosting", usage:0 }
];

function App() {
  const [apps, setApps] = useState(() => {
    const savedApps = localStorage.getItem("apps");
    if(savedApps && JSON.parse(savedApps).length > 0){
      return JSON.parse(savedApps);
    }
    return defaultApps;
  });

  const [search, setSearch] = useState("");

  // Save apps to localStorage
  useEffect(() => {
    localStorage.setItem("apps", JSON.stringify(apps));
  }, [apps]);

  const addApp = (app) => setApps([...apps, app]);
  const deleteApp = (id) => setApps(apps.filter(app => app.id !== id));
  const increaseUsage = (id) => setApps(
    apps.map(app => app.id === id ? { ...app, usage: app.usage + 1 } : app)
  );

  const filteredApps = apps.filter(app =>
    app.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="header">Cloud Application Catalog</h1>

      <button 
  onClick={() => document.body.classList.toggle("dark")}
  style={{
    position: "absolute",
    top: "20px",
    right: "20px",
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#ffc8dd",
    cursor: "pointer"
  }}
>
  🌙
</button>

      {/* Dashboard Summary */}
      <div style={{display:"flex",gap:"20px",marginBottom:"20px"}}>
        <div className="card" style={{flex:1}}>
          <h3>Total Apps</h3>
          <h2>{apps.length}</h2>
        </div>
        <div className="card" style={{flex:1}}>
          <h3>Most Used</h3>
          <h2>{apps.length > 0 ? apps.reduce((a,b)=> a.usage > b.usage ? a : b).name : "None"}</h2>
        </div>
        <div className="card" style={{flex:1}}>
          <h3>Total Categories</h3>
          <h2>{[...new Set(apps.map(app=>app.category))].length}</h2>
        </div>
      </div>

      <div className="card"><h2>Add Cloud Application</h2><AddApp addApp={addApp}/></div>
      <div className="card search-card"><h2>Search Applications</h2>
        <SearchFilter search={search} setSearch={setSearch}/>
      </div>
      <div className="card"><h2>Applications</h2><AppList apps={filteredApps} deleteApp={deleteApp} increaseUsage={increaseUsage}/></div>
      <div className="card"><Recommendation apps={apps}/></div>
      <div className="card"><Analytics apps={apps}/></div>
      <div className="card"><LiveLink/></div>
    </div>
  );
}

export default App;
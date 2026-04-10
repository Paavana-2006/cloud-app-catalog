import React from "react";

function LiveLink() {
  return (
    <div style={{marginTop:"20px", padding:"10px", textAlign:"center"}}>
      🔗 Live Project:{" "}
      <a 
        href="https://cloud-app-catalog.vercel.app" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{color:"blue", fontWeight:"bold"}}
      >
        https://cloud-app-catalog.vercel.app
      </a>
    </div>
  );
}

export default LiveLink;
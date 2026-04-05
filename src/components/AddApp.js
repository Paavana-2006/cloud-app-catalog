import React, { useState } from "react";

function AddApp({ addApp }) {

const [name, setName] = useState("");
const [category, setCategory] = useState("AI");
const [version, setVersion] = useState("");
const [dependencies, setDependencies] = useState("");
const [tags, setTags] = useState("");

const handleSubmit = (e) => {
e.preventDefault();

addApp({
id: Date.now(),
name,
category,
version,
dependencies,
tags,
usage: 0
});

setName("");
setVersion("");
setDependencies("");
setTags("");
};

return (

<form onSubmit={handleSubmit}>

<input
placeholder="App Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>
<option>AI</option>
<option>Compute</option>
<option>Storage</option>
<option>Security</option>
<option>Networking</option>
<option>Search</option>
</select>

<input
placeholder="Version"
value={version}
onChange={(e)=>setVersion(e.target.value)}
/>

<input
placeholder="Dependencies"
value={dependencies}
onChange={(e)=>setDependencies(e.target.value)}
/>

<input
placeholder="Tags"
value={tags}
onChange={(e)=>setTags(e.target.value)}
/>

<button>Add App</button>

</form>

);
}

export default AddApp;
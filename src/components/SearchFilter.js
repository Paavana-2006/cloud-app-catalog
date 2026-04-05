import React, { useState } from "react";

function SearchFilter({ search, setSearch }) {

const [input, setInput] = useState("");

const handleSearch = () => {
setSearch(input);
};

const handleClear = () => {
setInput("");
setSearch("");
};

return (

<div style={{display:"flex", gap:"10px"}}>

<input
type="text"
placeholder="Search Apps"
value={input}
onChange={(e)=>{
setInput(e.target.value);
setSearch(e.target.value);
}}
/>

<button onClick={handleSearch}>
Search
</button>

<button onClick={handleClear}>
Clear
</button>

</div>

);

}

export default SearchFilter;
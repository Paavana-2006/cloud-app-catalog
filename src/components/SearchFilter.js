import React, { useState } from "react";

function SearchFilter({ setSearch }) {

const [input, setInput] = useState("");

const handleSearch = () => {
setSearch(input);
};

const handleKeyPress = (e) => {
if(e.key === "Enter"){
setSearch(input);
}
};

return (

<div>

<input
type="text"
placeholder="Search Apps"
value={input}
onChange={(e)=>setInput(e.target.value)}
onKeyPress={handleKeyPress}
/>

<button onClick={handleSearch}>
Search
</button>

</div>

);

}

export default SearchFilter;
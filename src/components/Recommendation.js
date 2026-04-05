function Recommendation({ apps }) {

const recommended =
[...apps]
.sort((a,b)=> b.usage - a.usage)
.slice(0,3);

return(

<div>

<h2>Recommended Apps</h2>

{recommended.length === 0 ? (
<p>No recommendations yet</p>
) : (

recommended.map(app=>(
<div key={app.id}>
<p>{app.name} ({app.category})</p>
</div>
))

)}

</div>

);

}

export default Recommendation;
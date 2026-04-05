import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
CartesianGrid,
ResponsiveContainer
} from "recharts";

function Analytics({ apps }) {

const data = apps.map(app => ({
name: app.name,
usage: app.usage || 0
}));

return (

<div>

<h2>Analytics Dashboard</h2>

<p>Total Apps: {apps.length}</p>

<ResponsiveContainer width="100%" height={300}>
<BarChart
data={data}
margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
>
<CartesianGrid strokeDasharray="3 3" />
<XAxis dataKey="name" />
<YAxis />
<Tooltip />

<Bar
dataKey="usage"
fill="#3b82f6"
radius={[8, 8, 0, 0]}
barSize={60}
/>

</BarChart>
</ResponsiveContainer>

</div>

);

}

export default Analytics;
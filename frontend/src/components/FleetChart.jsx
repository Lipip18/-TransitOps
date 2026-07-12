import {
    Pie,
    PieChart,
    Tooltip
} from "recharts";

function FleetChart({
  available,
  maintenance,
  active,
}) {
  const data = [
    {
      name: "Available",
      value: available,
    },
    {
      name: "Maintenance",
      value: maintenance,
    },
    {
      name: "On Trip",
      value: active,
    },
  ];

  return (
    <PieChart
      width={400}
      height={300}
    >
      <Pie
        data={data}
        dataKey="value"
        outerRadius={100}
        label
      />

      <Tooltip />
    </PieChart>
  );
}

export default FleetChart;
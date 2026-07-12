function StatusFilter({
  value,
  onChange,
  options,
}) {
  return (
    <select
      value={value}
      onChange={onChange}
      style={{
        padding: "10px",
        marginLeft: "20px",
        borderRadius: "6px",
      }}
    >
      {options.map((option) => (
        <option
          key={option}
          value={option}
        >
          {option}
        </option>
      ))}
    </select>
  );
}

export default StatusFilter;
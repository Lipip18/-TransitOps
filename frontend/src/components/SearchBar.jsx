function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        padding: "10px",
        width: "300px",
        borderRadius: "6px",
        border: "1px solid #ccc",
        marginBottom: "20px",
      }}
    />
  );
}

export default SearchBar;
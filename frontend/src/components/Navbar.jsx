function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="h-[70px] bg-white px-5 border-b border-gray-300 flex items-center justify-between">
      <h3 className="text-xl font-semibold">Fleet Management Dashboard</h3>

      <span className="text-gray-700">
        Welcome, {user?.name || "User"}
      </span>
    </div>
  );
}

export default Navbar;
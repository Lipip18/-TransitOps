function Loader() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="w-14 h-14 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>

      <p className="mt-4 text-gray-600 text-lg">
        Loading TransitOps...
      </p>
    </div>
  );
}

export default Loader;
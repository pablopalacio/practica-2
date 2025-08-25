const LoadingSpinner = ({ message = "Cargando..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
  <div className="animate-spin rounded-full h-16 w-16 border-r-2 border-blue-300 absolute top-0"></div>
      </div>
      <p className="text-gray-600 text-lg mt-4 animate-pulse">{message}</p>
    </div>
  );
};

export default LoadingSpinner;

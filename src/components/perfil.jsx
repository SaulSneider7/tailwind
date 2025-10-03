export default function Perfil() {
  return (
    <div className="max-w-xs bg-white rounded-lg shadow-md p-6 text-center">
      <div className="w-24 h-24 mx-auto bg-gray-200 rounded-full mb-4 flex items-center justify-center text-gray-400 text-3xl">
        <i className="fa-solid fa-user"></i>
      </div>
      <h2 className="text-xl font-bold flex items-center justify-center gap-2">
        John Doe <i className="fa-solid fa-circle-check text-blue-500"></i>
      </h2>
      <p className="text-gray-500">@username</p>
      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        <i className="fa-solid fa-user-plus mr-2"></i> Follow
      </button>
      <div className="flex justify-around mt-4 text-center">
        <div>
          <p className="font-bold">1,234</p>
          <p className="text-gray-500 text-sm"><i className="fa-solid fa-users"></i> Followers</p>
        </div>
        <div>
          <p className="font-bold">567</p>
          <p className="text-gray-500 text-sm"><i className="fa-solid fa-user-check"></i> Following</p>
        </div>
      </div>
      <p className="mt-4 text-gray-600 text-sm">
        This is a short bio.
      </p>
    </div>
  );
}

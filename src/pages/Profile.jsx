export default function Profile() {
  const user = JSON.parse(
    localStorage.getItem("currypoint-user")
  );

  function logout() {
    localStorage.removeItem(
      "currypoint-user"
    );

    window.location.reload();
  }

  return (
    <div className="min-h-screen bg-orange-50 p-4">

      <h1 className="text-3xl font-bold text-orange-600 mb-6">
        Profile
      </h1>

      <div className="bg-white rounded-2xl p-5 shadow-sm">

        <p className="text-gray-500">
          Mobile Number
        </p>

        <p className="font-semibold text-lg">
          {user?.phone}
        </p>

      </div>

      <button
        onClick={logout}
        className="mt-6 w-full bg-red-500 text-white py-3 rounded-xl"
      >
        Logout
      </button>

    </div>
  );
}
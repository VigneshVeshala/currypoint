export default function Header() {
  return (
    <div className="mb-5">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-orange-600">
            CurryPoint
          </h1>

          <p className="text-sm text-gray-500">
            Hyderabad Curry Discovery
          </p>
        </div>

        <button className="bg-black text-white px-3 py-1 rounded-lg text-sm">
          తెలుగు
        </button>
      </div>

      <div className="mt-4">
        <input
          type="text"
          placeholder="Search curries..."
          className="w-full bg-white border rounded-xl px-4 py-3 outline-none"
        />
      </div>

    </div>
  );
}
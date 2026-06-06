import { useState } from "react";

export default function Login() {

  const [phone, setPhone] = useState("");

  function handleLogin() {

    if (!phone) {
      alert("Enter phone number");
      return;
    }

    localStorage.setItem(
      "currypoint-user",
      JSON.stringify({
        phone,
      })
    );

    alert("Login successful!");
    
    window.location.reload();
  }

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">

      <div className="bg-white rounded-3xl shadow-sm p-6 w-full max-w-sm">

        <h1 className="text-3xl font-bold text-orange-600 mb-2">
          CurryPoint
        </h1>

        <p className="text-gray-500 mb-6">
          Login to continue
        </p>

        <input
          type="text"
          placeholder="Enter mobile number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border rounded-xl px-4 py-3 mb-4"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-3 rounded-xl font-medium"
        >
          Continue
        </button>

      </div>

    </div>
  );
}
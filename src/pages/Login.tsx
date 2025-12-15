export default function Login() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-800 to-blue-600 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border border-blue-200">
        
        {/* Logo + Judul */}
        <div className="text-center mb-6">
          <div className="flex justify-center">
            <img 
              src="/logo.png" 
              alt="Logo Pemerintah" 
              className="w-20 mb-3"
            />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">
            Sistem Pemerintahan Desa
          </h1>
          <p className="text-gray-600 text-sm">
            Masuk untuk melanjutkan
          </p>
        </div>

        <form className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 
              focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 
              focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg 
            shadow-md transition"
          >
            Masuk
          </button>
        </form>

        {/* Footer kecil */}
        <p className="text-center text-gray-500 text-xs mt-5">
          © {new Date().getFullYear()} Pemerintah Desa – GovConnect
        </p>
      </div>
    </div>
  );
}

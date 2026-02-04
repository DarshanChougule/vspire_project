import { useNavigate } from "react-router-dom";

function UserData() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-96 space-y-3">
        <h2 className="text-2xl font-bold text-center">User Profile</h2>

        <p><span className="font-semibold">Name:</span> {user.name}</p>
        <p><span className="font-semibold">Age:</span> {user.age}</p>
        <p><span className="font-semibold">Phone:</span> {user.phone}</p>
        <p><span className="font-semibold">Email:</span> {user.email}</p>
        <p><span className="font-semibold">Address:</span> {user.address}</p>
        <p><span className="font-semibold">Pincode:</span> {user.pincode}</p>

        <button
          className="w-full bg-blue-600 text-white py-2 rounded"
          onClick={() => navigate("/edit-profile")}
        >
          Update Profile
        </button>

        <button
          className="w-full bg-purple-600 text-white py-2 rounded"
          onClick={() => navigate("/change-password")}
        >
          Change Password
        </button>

        <button
          className="w-full bg-red-600 text-white py-2 rounded"
          onClick={() => {
            localStorage.removeItem("isLoggedIn");
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default UserData;

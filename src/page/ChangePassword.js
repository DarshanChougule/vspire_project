import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [data, setData] = useState({
    newPassword: "",
    confirmPassword: "",
    confirm: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data.confirm) {
      alert("Please confirm password change");
      return;
    }

    if (data.newPassword !== data.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({ ...user, password: data.newPassword })
    );

    navigate("/user");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-96 space-y-3"
      >
        <h2 className="text-2xl font-bold text-center">Change Password</h2>

        <input
          type="password"
          placeholder="New Password"
          className="border p-2 w-full"
          onChange={(e) =>
            setData({ ...data, newPassword: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="border p-2 w-full"
          onChange={(e) =>
            setData({ ...data, confirmPassword: e.target.value })
          }
        />

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            onChange={(e) =>
              setData({ ...data, confirm: e.target.checked })
            }
          />
          I confirm to change my password
        </label>

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Update Password
        </button>

        <button
          type="button"
          className="w-full bg-gray-500 text-white py-2 rounded"
          onClick={() => navigate("/user")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default ChangePassword;

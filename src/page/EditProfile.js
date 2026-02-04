import { useState } from "react";
import { useNavigate } from "react-router-dom";

function EditProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );
  const [errors, setErrors] = useState({});

  if (!user) return null;

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!user.name.trim()) newErrors.name = "Name is required";
    if (!user.age || user.age <= 0) newErrors.age = "Valid age is required";
    if (!/^[0-9]{10}$/.test(user.phone))
      newErrors.phone = "Phone must be 10 digits";
    if (!/\S+@\S+\.\S+/.test(user.email))
      newErrors.email = "Valid email is required";
    if (!user.address.trim())
      newErrors.address = "Address is required";
    if (!/^[0-9]{6}$/.test(user.pincode))
      newErrors.pincode = "Pincode must be 6 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!validate()) return;

    localStorage.setItem("user", JSON.stringify(user));
    navigate("/user");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form onSubmit={handleUpdate} className="w-96 space-y-1">
        <h2 className="text-xl font-bold">Edit Profile</h2>

        <input name="name" value={user.name} className="border w-full" onChange={handleChange} />
        {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}

        <input name="age" value={user.age} className="border w-full" onChange={handleChange} />
        {errors.age && <p className="text-red-600 text-sm">{errors.age}</p>}

        <input name="phone" value={user.phone} className="border w-full" onChange={handleChange} />
        {errors.phone && <p className="text-red-600 text-sm">{errors.phone}</p>}

        <input name="email" value={user.email} className="border w-full" onChange={handleChange} />
        {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}

        <textarea name="address" value={user.address} className="border w-full" onChange={handleChange} />
        {errors.address && <p className="text-red-600 text-sm">{errors.address}</p>}

        <input name="pincode" value={user.pincode} className="border w-full" onChange={handleChange} />
        {errors.pincode && <p className="text-red-600 text-sm">{errors.pincode}</p>}

        <button className="bg-green-600 text-white w-full mt-2">
          Update
        </button>

        <button
          type="button"
          className="bg-gray-500 text-white w-full"
          onClick={() => navigate("/user")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditProfile;

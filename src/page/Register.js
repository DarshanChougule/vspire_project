import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    address: "",
    pincode: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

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
    if (user.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!validate()) return;

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleRegister}
        className="bg-white w-full max-w-md p-6 rounded-lg shadow-md space-y-2"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">
          Register / Update
        </h2>

        {/* Name */}
        <input
          name="name"
          placeholder="Full Name"
          className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}

        {/* Age */}
        <input
          name="age"
          type="number"
          placeholder="Age"
          className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        {errors.age && <p className="text-red-600 text-sm">{errors.age}</p>}

        {/* Phone */}
        <input
          name="phone"
          placeholder="Phone"
          className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        {errors.phone && <p className="text-red-600 text-sm">{errors.phone}</p>}

        {/* Email */}
        <input
          name="email"
          placeholder="Email"
          className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}

        {/* Address */}
        <textarea
          name="address"
          placeholder="Address"
          className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        {errors.address && <p className="text-red-600 text-sm">{errors.address}</p>}

        {/* Pincode */}
        <input
          name="pincode"
          placeholder="Pincode"
          className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        {errors.pincode && <p className="text-red-600 text-sm">{errors.pincode}</p>}

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={handleChange}
        />
        {errors.password && <p className="text-red-600 text-sm">{errors.password}</p>}

        {/* Submit */}
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold w-full py-2 rounded mt-3"
        >
          Save
        </button>
      </form>
    </div>
  );
}

export default Register;

import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../features/auth/authSlice";

const Register = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    dispatch(
      registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
      })
    );
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto mt-10 p-6 border">
      <input
        className="w-full mb-3 border p-2"
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        className="w-full mb-3 border p-2"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        className="w-full mb-3 border p-2"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="w-full bg-blue-500 text-white py-2">Register</button>
    </form>
  );
};

export default Register;

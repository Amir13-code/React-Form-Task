import { useState } from "react";

function Form({ onSubmit }) {
  const [formData, setFormData] = useState({
    ad: "",
    soyad: "",
    email: "",
    sifre: "",
  });

  const change = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const send = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ ad: "", soyad: "", email: "", sifre: "" });
  };
  return (
    <form onSubmit={send} className="flex flex-col space-y-3">
      <input
        type="text"
        name="ad"
        placeholder="Ad"
        value={formData.ad}
        onChange={change}
        className="border border-gray-300 rounded p-2"
        required
      />
      <input
        type="text"
        name="soyad"
        placeholder="Soyad"
        value={formData.soyad}
        onChange={change}
        className="border border-gray-300 rounded p-2"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={change}
        className="border border-gray-300 rounded p-2"
        required
      />
      <input
        type="password"
        name="sifre"
        placeholder="Şifrə"
        value={formData.sifre}
        onChange={change}
        className="border border-gray-300 rounded p-2"
        required
      />
      <button
        type="submit"
        className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        LOGIN
      </button>
    </form>
  );
}

export default Form;

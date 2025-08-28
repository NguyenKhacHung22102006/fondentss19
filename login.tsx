import React, { useState } from "react";

function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "" });

  const validate = () => {
    let valid = true;
    let newErrors = { name: "", email: "" };

    if (!name.trim()) {
      newErrors.name = "Trường này là bắt buộc";
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Trường này là bắt buộc";
      valid = false;
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Email không hợp lệ";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert("Gửi thành công!");
      setName("");
      setEmail("");
      setErrors({ name: "", email: "" });
    }
  };

  return (
    <div>
      <h2>Đăng ký thông tin</h2>
      <form onSubmit={handleSubmit}>
        <label>Họ tên</label>
        <input
          type="text"
          value={name}
          placeholder="Nhập họ tên..."
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p>⚠ {errors.name}</p>}
        <label>Email</label>
        <input
          type="email"
          value={email}
          placeholder="example@gmail.com"
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p>{errors.email}</p>}
        <button type="submit" disabled={!!errors.name || !!errors.email}>
          Gửi
        </button>
      </form>
    </div>
  );
}

export default RegisterForm;

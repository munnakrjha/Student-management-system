import React, { useState } from "react";
import axios from "axios";

const Create = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    course: "",
    marks: "",
  });

  const [error, setError] = useState("");

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) {
      setError("Invalid email format ");
    } else {
      setError("");
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setValues({ ...values, [id]: value });

    if (id === "email") {
      validateEmail(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (error) {
      alert("Please fix the errors before submitting.");
      return;
    }

    axios
      .post("http://localhost:8081/student", values)
      .then((res) => {
        console.log(res.data);
        alert("Student added successfull");
      })
      .catch((err) => console.log(err));
  };

  
  return (
    <div className="flex h-screen bg-blue-600 justify-center items-center">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Add Student</h2>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Enter Name"
              className="w-full border border-gray-300 px-3 py-2 rounded"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={values.email}
              onChange={handleChange}
              placeholder="Enter Email"
              className={`w-full border px-3 py-2 rounded ${
                error ? "border-red-500" : "border-gray-300"
              }`}
              required
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          {/* Course */}
          <div className="mb-4">
            <label htmlFor="course" className="block text-gray-700 font-medium mb-2">
              Course
            </label>
            <input
              type="text"
              id="course"
              value={values.course}
              onChange={handleChange}
              placeholder="Enter Course"
              className="w-full border border-gray-300 px-3 py-2 rounded"
              required
            />
          </div>

          {/* Marks */}
          <div className="mb-4">
            <label htmlFor="marks" className="block text-gray-700 font-medium mb-2">
              Marks
            </label>
            <input
              type="number"
              id="marks"
              value={values.marks}
              onChange={handleChange}
              placeholder="Enter Marks"
              className="w-full border border-gray-300 px-3 py-2 rounded"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Create;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Edit = () => {
  const { id } = useParams(); // get student id from URL
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    email: "",
    course: "",
    marks: "",
  });

  const [error, setError] = useState("");

  // ✅ Fetch student details by ID
  useEffect(() => {
    axios
      .get(`http://localhost:8081/read/${id}`)
      .then((res) => {
        if (res.data.length > 0) {
          setValues({
            name: res.data[0].Name,
            email: res.data[0].Email,
            course: res.data[0].Course,
            marks: res.data[0].Marks,
          });
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  // ✅ Email validation
  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) {
      setError("Invalid email format");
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
      .put(`http://localhost:8081/update/${id}`, values)
      .then((res) => {
        alert("Student updated successfully");
        navigate("/"); 
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="flex h-screen bg-blue-600 justify-center items-center">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Edit Student</h2>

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
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Update
          </button>
        </form>
      </div>
    </div>
  );
};

export default Edit;

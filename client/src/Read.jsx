import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function Read() {
  const { id } = useParams();
  const [student, setStudent] = useState({});

  useEffect(() => {
    axios
      .get(`http://localhost:8081/students/${id}`) 
      .then((res) => {
        setStudent(res.data);
      })
      .catch((err) => {
        console.error("Error fetching student:", err);
      });
  }, [id]);

  return (
    <div className="flex items-center justify-center h-screen bg-blue-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Student Details
        </h2>

        <div className="space-y-4">
          <p className="text-lg"><span className="font-semibold">ID:</span> {student.id}</p>
          <p className="text-lg"><span className="font-semibold">Name:</span> {student.name}</p>
          <p className="text-lg"><span className="font-semibold">Email:</span> {student.email}</p>
          <p className="text-lg"><span className="font-semibold">Course:</span> {student.course}</p>
          <p className="text-lg"><span className="font-semibold">Marks:</span> {student.marks}</p>
        </div>

        <div className="mt-6 flex justify-between">
          <Link
            to="/"
            className="px-4 py-2 rounded bg-gray-500 text-white hover:bg-gray-600"
          >
            Back
          </Link>
          <Link
            to={`/edit/${student.id}`}
            className="px-4 py-2 rounded bg-amber-500 text-white hover:bg-amber-600"
          >
            Edit
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Read;

import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Home () {
    const [data,setData] = useState([])
    useEffect(() => {
  axios.get("http://localhost:8081/")
    .then(res => {
      console.log(res.data);   
      setData(res.data);   
    })
    .catch(err => console.log(err));
}, []);

     const handleDelete= (ID)=>{
        axios.delete('http://localhost:8081/delete/'+ID)
        .then(res =>{
            location.reload();
        })
        .catch(err=>console.log(err));

     }
  return (
   <div className='flex h-screen bg-blue-600 justify-center items-cente'>
    <div className='bg-white shadow-lg rounded-lg p-6 w-full max-w-4xl'>
        <h2 className='text-2xl font-bold mb-4'>Student Management System</h2>
        <div className='mb-4'>
            <Link to="/create"className='inline-block px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700'>Create +</Link>
        </div>
        <table className='w-full border border-gray-300 text-left'>
            <thead className='bg-gray-100'>
                <tr>
                    <th className='p-2 border'>ID</th>
                    <th className='p-2 border'>Name</th>
                    <th className='p-2 border'>Email</th>
                    <th className='p-2 border'>Course</th>
                    <th className='p-2 border'>Marks</th>
                    <th className='p-2 border'>Action</th>


                </tr>
            </thead>
            <tbody>
                {data.map((student,index)=>{
                    return <tr key={index}>
                        <td className='p-2 border'>{student.ID}</td>
                        <td className='p-2 border'>{student.Name}</td>
                        <td className='p-2 border'>{student.Email}</td>
                        <td className='p-2 border'>{student.Course}</td>
                        <td className='p-2 border'>{student.Marks}</td>
                        <td className='p-2 border'>
                            <Link to ={`/read/${student.ID}`} className='px-3 py-1.5 text-sm rounded-md bg-blue-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500'>Read</Link>
                            <Link to={`/edit/${student.ID}`}      className="px-3 py-1.5 text-sm rounded-md bg-amber-500 text-white hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400"
                          >Edit</Link>
                            <button  onClick={()=>handleDelete(student.ID)}      className="px-3 py-1.5 text-sm rounded-md bg-red-600 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
>Delete</button>
                        </td>
                    </tr>

                })}
            </tbody>
        </table>
    </div>
   </div>

  )
}

export default Home


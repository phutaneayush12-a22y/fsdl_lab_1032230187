import { useEffect, useState } from "react";
import axios from "axios";
import EditStudent from "./EditStudent";

function ViewStudents() {
  const [students, setStudents] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/student/view");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔥 DELETE FUNCTION
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/student/delete/${id}`);
    fetchData(); // refresh after delete
  };

  return (
    <div>
      <h2>Student List</h2>

      {students.map((s) => (
        <div className="student-card" key={s._id}>
          <p><b>Name:</b> {s.name}</p>
          <p><b>Email:</b> {s.email}</p>
          <p><b>Course:</b> {s.course}</p>

          {/* 🔴 DELETE BUTTON */}
          <button onClick={() => handleDelete(s._id)}>Delete</button>

          {/* 🟢 UPDATE COMPONENT */}
          <EditStudent student={s} fetchData={fetchData} />
        </div>
      ))}
    </div>
  );
}

export default ViewStudents;
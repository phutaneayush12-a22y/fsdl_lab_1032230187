import { useState } from "react";
import axios from "axios";

function EditStudent({ student, fetchData }) {
  const [name, setName] = useState(student.name);
  const [email, setEmail] = useState(student.email);
  const [course, setCourse] = useState(student.course);

  // 🔥 UPDATE FUNCTION
  const handleUpdate = async () => {
    await axios.put(
      `http://localhost:5000/student/update/${student._id}`,
      { name, email, course }
    );

    alert("Student Updated");
    fetchData(); // refresh after update
  };

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input value={course} onChange={(e) => setCourse(e.target.value)} />

      {/* 🟢 UPDATE BUTTON */}
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default EditStudent;
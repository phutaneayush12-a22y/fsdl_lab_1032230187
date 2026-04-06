import { useState } from "react";
import axios from "axios";

function AddStudent() {
  const [data, setData] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/student/add", data);
    alert("Student Added");
  };

  return (
    <div>
      <h2>Add Student</h2>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <br /><br />

      <input name="email" placeholder="Email" onChange={handleChange} />
      <br /><br />

      <input name="course" placeholder="Course" onChange={handleChange} />
      <br /><br />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddStudent;
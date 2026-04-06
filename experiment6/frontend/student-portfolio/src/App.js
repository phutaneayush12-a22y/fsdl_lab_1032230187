import './App.css';
import AddStudent from './components/AddStudent';
import ViewStudents from './components/ViewStudents';

function App() {
  return (
    <div className="container">
      <AddStudent />
      <ViewStudents />
    </div>
  );
}

export default App;
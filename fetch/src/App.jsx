
import { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getStudents() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch data");
        }

        const data = await response.json();
        setStudents(data);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    }

    getStudents();
  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Student Details</h2>

      {students.map((student) => (
        <p key={student.id}>
          {student.name}
        </p>
      ))}
    </div>
  );
}

export default App;
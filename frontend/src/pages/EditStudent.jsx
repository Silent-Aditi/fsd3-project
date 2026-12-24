import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import StudentForm from "../components/StudentForm";
import {
  getStudentById,
  updateStudent,
} from "../services/student.service";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const [fetching, setFetching] = useState(true);

  // Fetch student details
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const data = await getStudentById(id);
        setStudent(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setFetching(false);
      }
    };

    fetchStudent();
  }, [id]);

  // Update student details
  const handleSubmit = async (studentData) => {
    await updateStudent(id, studentData);
    navigate("/students");
  };

  // Loading State
  if (fetching) {
    return (
      <p className="p-8 text-center text-slate-500">
        Loading student...
      </p>
    );
  }

  // Student Not Found
  if (!student) {
    return (
      <div className="rounded-xl bg-white p-6">
        <p className="mb-4 text-red-500">
          {error || "Student not found"}
        </p>

        <Link
          to="/students"
          className="text-blue-600 hover:text-blue-800"
        >
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">

      {/* Back Link */}
      <Link
        to="/students"
        className="text-sm text-blue-600 hover:text-blue-800"
      >
        ← Back to Students
      </Link>

      {/* Page Title */}
      <h1 className="my-5 text-2xl font-bold text-slate-800">
        Edit Student
      </h1>

      {/* Edit Form */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <StudentForm
          initialData={student}
          onSubmit={handleSubmit}
        />
      </div>

    </div>
  );
}

export default EditStudent;
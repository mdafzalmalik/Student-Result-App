import React, { useState } from "react";
import "./styles.css";

import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetailsModal from "./components/StudentDetailsModal";

import {
  getStudents,
  getStudentById,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [mode, setMode] = useState("list");
  const [selected, setSelected] = useState(null);
  const [modalStudent, setModalStudent] = useState(null);

  const handleLoad = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      alert("Failed to load students");
      console.error(err);
    }
  };

  const handleAddStart = () => {
    setSelected(null);
    setMode("add");
  };

  const handleAdd = async (student) => {
    try {
      await addStudent(student);
      alert("Student added. Click Load Students to see it.");
      setMode("list");
    } catch (err) {
      alert("Add failed");
      console.error(err);
    }
  };

  const handleEditStart = (student) => {
    setSelected(student);
    setMode("edit");
  };

  const handleEdit = async (student) => {
    try {
      await updateStudent(selected.id, student);
      alert("Student updated. Click Load Students to refresh list.");
      setMode("list");
      setSelected(null);
    } catch (err) {
      alert("Update failed");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this student? This cannot be undone.");
    if (!ok) return;
    try {
      await deleteStudent(id);
      alert("Student deleted. Click Load Students to refresh list.");
    } catch (err) {
      alert("Delete failed");
      console.error(err);
    }
  };

  const handleView = async (id) => {
    try {
      const s = await getStudentById(id);
      setModalStudent(s);
    } catch (err) {
      alert("Failed to get student details");
      console.error(err);
    }
  };

  const closeModal = () => setModalStudent(null);

  return (
    <div className="app">
      <div className="header">
        <div className="logo"></div>
        <div>
          <div className="title">Student Result App</div>
        </div>
      </div>

      <div className="layout">
        <div>
          {mode === "list" && (
            <div className="card">
              <h3>Quick Help</h3>
              <p className="muted">
                • Click <b>Load Students</b> to get the list from server.<br />
                • Click <b>Add Student</b> to open the add form.<br />
                • Click <b>View</b> to open a centered card with student details.<br />
                • After Add/Edit/Delete, click <b>Load Students</b> to refresh.
              </p>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  className="btn"
                  onClick={() => alert("Tip: Click Load Students first to see list.")}
                >
                  Tip
                </button>
                <button className="btn">Info</button>
              </div>
            </div>
          )}

          {mode === "add" && (
            <StudentForm onSubmit={handleAdd} onCancel={() => setMode("list")} />
          )}

          {mode === "edit" && selected && (
            <StudentForm
              initialData={selected}
              onSubmit={handleEdit}
              onCancel={() => {
                setMode("list");
                setSelected(null);
              }}
            />
          )}
        </div>

        <div>
          <StudentList
            students={students}
            onLoad={handleLoad}
            onAdd={handleAddStart}
            onEdit={handleEditStart}
            onDelete={handleDelete}
            onView={handleView}
          />
        </div>
      </div>

      {modalStudent && (
        <StudentDetailsModal student={modalStudent} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;

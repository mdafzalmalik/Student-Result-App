import React from "react";

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView }) {
  return (
    <div>
      <div className="top-controls">
        <button className="btn" onClick={onLoad}>Load Students</button>
        <button className="btn btn-accent" onClick={onAdd}>Add Student</button>
      </div>

      <div className="table-card card">
        {students.length === 0 ? (
          <div className="empty">
            No students yet. Click <b>Load Students</b> to fetch data.
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th style={{ width: 220 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.section}</td>
                  <td>{s.marks}</td>
                  <td>{s.grade}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn" onClick={() => onView(s.id)}>View</button>
                      <button className="btn" onClick={() => onEdit(s)}>Edit</button>
                      <button className="btn" onClick={() => onDelete(s.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default StudentList;

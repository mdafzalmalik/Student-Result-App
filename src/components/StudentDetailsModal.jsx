import React from "react";

function StudentDetailsModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        style={{ width: "520px", padding: "28px" }}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: "20px" }}>{student.name}</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Section {student.section} • Grade {student.grade}
            </div>
          </div>
          <div className="actions">
            <button className="btn" onClick={onClose}>Close</button>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <p style={{ margin: "8px 0" }}><strong>Marks:</strong> {student.marks}</p>
        </div>
      </div>
    </div>
  );
}

export default StudentDetailsModal;

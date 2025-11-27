import React, { useState } from "react";

function StudentForm({ initialData, onSubmit, onCancel }) {
  const [name, setName] = useState(initialData?.name || "");
  const [section, setSection] = useState(initialData?.section || "");
  const [marks, setMarks] = useState(initialData?.marks || "");
  const [grade, setGrade] = useState(initialData?.grade || "");

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) { alert("Please enter name"); return; }
    onSubmit({ name, section, marks, grade });
  };

  return (
    <div className="card">
      <h3>{initialData ? "Edit Student" : "Add Student"}</h3>
      <form onSubmit={submit}>
        <input className="input" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input className="input" placeholder="Section" value={section} onChange={e => setSection(e.target.value)} />
        <input className="input" placeholder="Marks" value={marks} onChange={e => setMarks(e.target.value)} />
        <input className="input" placeholder="Grade" value={grade} onChange={e => setGrade(e.target.value)} />
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button type="submit" className="btn btn-accent">Save</button>
          <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;

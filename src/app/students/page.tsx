"use client";

import { useEffect, useState } from "react";
import { getStudents, saveStudent, updateStudent } from "@/lib/firestoreData";
import { Student } from "@/types";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
});

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [newName, setNewName] = useState("");
  const [newJoinedOn, setNewJoinedOn] = useState("");
  const [newSkillLevel, setNewSkillLevel] = useState<Student["skillLevel"]>("Beginner");
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editJoinedOn, setEditJoinedOn] = useState("");
  const [editSkillLevel, setEditSkillLevel] = useState<Student["skillLevel"]>("Beginner");

  useEffect(() => {
    async function loadStudents() {
      try {
        const loadedStudents = await getStudents();
        setStudents(loadedStudents);
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : "Failed to load students from Firebase.",
        );
      }
    }

    void loadStudents();
  }, []);

  function nextStudentId(currentStudents: Student[]) {
    const maxId = currentStudents.reduce((max, student) => {
      const numeric = Number(student.id.replace("s-", ""));
      return Number.isNaN(numeric) ? max : Math.max(max, numeric);
    }, 0);

    return `s-${String(maxId + 1).padStart(3, "0")}`;
  }

  async function handleAddStudent() {
    if (!newName || !newJoinedOn || isSaving) {
      return;
    }

    const newStudent: Student = {
      id: nextStudentId(students),
      name: newName.trim(),
      joinedOn: newJoinedOn,
      skillLevel: newSkillLevel,
    };

    setError(null);
    setIsSaving(true);
    try {
      await saveStudent(newStudent);
      setStudents((current) => [...current, newStudent]);
      setNewName("");
      setNewJoinedOn("");
      setNewSkillLevel("Beginner");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Failed to add student.");
    } finally {
      setIsSaving(false);
    }
  }

  function startEdit(student: Student) {
    setEditingStudentId(student.id);
    setEditName(student.name);
    setEditJoinedOn(student.joinedOn);
    setEditSkillLevel(student.skillLevel);
  }

  function cancelEdit() {
    setEditingStudentId(null);
    setEditName("");
    setEditJoinedOn("");
    setEditSkillLevel("Beginner");
  }

  async function handleSaveEdit(studentId: string) {
    if (!editName || !editJoinedOn || isSaving) {
      return;
    }

    const updatedStudent: Student = {
      id: studentId,
      name: editName.trim(),
      joinedOn: editJoinedOn,
      skillLevel: editSkillLevel,
    };

    setError(null);
    setIsSaving(true);
    try {
      await updateStudent(updatedStudent);
      setStudents((current) =>
        current.map((student) => (student.id === studentId ? updatedStudent : student)),
      );
      cancelEdit();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Failed to update student.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-zinc-900">Students</h1>
      <p className="mt-1 text-zinc-600">All student entries for your crochet classes.</p>
      {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}

      <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
        <h2 className="text-sm font-semibold text-zinc-900">Add New Student</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-4">
          <input
            type="text"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            placeholder="Student name"
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
          />
          <input
            type="date"
            value={newJoinedOn}
            onChange={(event) => setNewJoinedOn(event.target.value)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
          />
          <select
            value={newSkillLevel}
            onChange={(event) => setNewSkillLevel(event.target.value as Student["skillLevel"])}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <button
            type="button"
            onClick={handleAddStudent}
            disabled={!newName || !newJoinedOn || isSaving}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
          >
            Add Student
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-600">
            <tr>
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="px-3 py-2 font-medium">Joined</th>
              <th className="px-3 py-2 font-medium">Skill Level</th>
              <th className="px-3 py-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b border-zinc-100">
                <td className="px-3 py-2 text-zinc-900">
                  {editingStudentId === student.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(event) => setEditName(event.target.value)}
                      className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
                    />
                  ) : (
                    student.name
                  )}
                </td>
                <td className="px-3 py-2 text-zinc-700">
                  {editingStudentId === student.id ? (
                    <input
                      type="date"
                      value={editJoinedOn}
                      onChange={(event) => setEditJoinedOn(event.target.value)}
                      className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
                    />
                  ) : (
                    dateFormatter.format(new Date(student.joinedOn))
                  )}
                </td>
                <td className="px-3 py-2 text-zinc-700">
                  {editingStudentId === student.id ? (
                    <select
                      value={editSkillLevel}
                      onChange={(event) =>
                        setEditSkillLevel(event.target.value as Student["skillLevel"])
                      }
                      className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  ) : (
                    student.skillLevel
                  )}
                </td>
                <td className="px-3 py-2">
                  {editingStudentId === student.id ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(student.id)}
                        disabled={!editName || !editJoinedOn || isSaving}
                        className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="rounded-lg border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startEdit(student)}
                      className="rounded-lg border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                    >
                      Edit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

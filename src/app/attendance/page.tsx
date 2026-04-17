"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getAttendanceRecords,
  getStudents,
  saveAttendanceRecord,
  updateAttendanceStatus,
} from "@/lib/firestoreData";
import { AttendanceRecord, Student } from "@/types";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
});

function toSortedUniqueDates(records: AttendanceRecord[]) {
  return Array.from(new Set(records.map((record) => record.classDate))).sort(
    (a, b) => new Date(a).getTime() - new Date(b).getTime(),
  );
}

function hasJoinedByDate(joinedOn: string, classDate: string) {
  return new Date(joinedOn).getTime() <= new Date(classDate).getTime();
}

function nextAttendanceId(records: AttendanceRecord[]) {
  const maxId = records.reduce((max, record) => {
    const numeric = Number(record.id.replace("a-", ""));
    return Number.isNaN(numeric) ? max : Math.max(max, numeric);
  }, 0);

  return `a-${String(maxId + 1).padStart(3, "0")}`;
}

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [newClassDate, setNewClassDate] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [loadedStudents, loadedAttendance] = await Promise.all([
          getStudents(),
          getAttendanceRecords(),
        ]);
        setStudents(loadedStudents);
        setRecords(loadedAttendance);
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Failed to load attendance from Firebase.",
        );
      }
    }

    void loadData();
  }, []);

  const classDates = useMemo(() => toSortedUniqueDates(records), [records]);

  const attendanceByStudentAndDate = useMemo(
    () => new Map(records.map((record) => [`${record.studentId}-${record.classDate}`, record])),
    [records],
  );

  async function toggleAttendance(studentId: string, classDate: string) {
    if (isSaving) {
      return;
    }

    const targetRecord = records.find(
      (record) => record.studentId === studentId && record.classDate === classDate,
    );

    if (!targetRecord) {
      return;
    }

    const isPresent = targetRecord.status === "Present";
    const updatedStatus: AttendanceRecord["status"] = isPresent ? "Absent" : "Present";
    const updatedHours = isPresent ? 0 : 1;

    setError(null);
    setIsSaving(true);

    try {
      await updateAttendanceStatus(targetRecord.id, updatedStatus, updatedHours);
      setRecords((current) =>
        current.map((record) =>
          record.id === targetRecord.id
            ? { ...record, status: updatedStatus, hours: updatedHours }
            : record,
        ),
      );
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "Failed to update attendance record.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function addNewDate() {
    if (!newClassDate) {
      return;
    }

    const alreadyExists = classDates.includes(newClassDate);
    if (alreadyExists) {
      return;
    }

    if (isSaving) {
      return;
    }

    const additions: AttendanceRecord[] = [];
    let nextId = nextAttendanceId(records);
    for (const student of students) {
      if (!hasJoinedByDate(student.joinedOn, newClassDate)) {
        continue;
      }

      additions.push({
        id: nextId,
        studentId: student.id,
        classDate: newClassDate,
        hours: 0,
        status: "Absent",
      });
      const nextNumeric = Number(nextId.replace("a-", "")) + 1;
      nextId = `a-${String(nextNumeric).padStart(3, "0")}`;
    }

    setError(null);
    setIsSaving(true);
    try {
      await Promise.all(additions.map((record) => saveAttendanceRecord(record)));
      setRecords((current) => [...current, ...additions]);
      setNewClassDate("");
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "Failed to add class date to Firebase.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-zinc-900">Attendance</h1>
      <p className="mt-1 text-zinc-600">
        Date-wise attendance with all students in columns. Click any cell to edit P/A.
      </p>
      <p className="mt-1 text-xs text-zinc-500">
        Legend: P = Present, A = Absent, × = Not joined yet for that date.
      </p>
      {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="new-date" className="text-xs font-medium text-zinc-600">
            Add upcoming class date
          </label>
          <input
            id="new-date"
            type="date"
            value={newClassDate}
            onChange={(event) => setNewClassDate(event.target.value)}
            className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-700 outline-none focus:border-zinc-500"
          />
        </div>
        <button
          type="button"
          onClick={addNewDate}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
          disabled={!newClassDate || classDates.includes(newClassDate) || isSaving}
        >
          Add Date
        </button>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-600">
            <tr>
              <th className="sticky left-0 bg-white px-3 py-2 font-medium">Date</th>
              {students.map((student) => (
                <th key={student.id} className="px-3 py-2 text-center font-medium whitespace-nowrap">
                  {student.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {classDates.map((classDate) => (
              <tr key={classDate} className="border-b border-zinc-100">
                <td className="sticky left-0 bg-white px-3 py-2 font-medium text-zinc-900">
                  {dateFormatter.format(new Date(classDate))}
                </td>
                {students.map((student) => {
                  const isApplicableForStudent = hasJoinedByDate(student.joinedOn, classDate);
                  const record = attendanceByStudentAndDate.get(`${student.id}-${classDate}`);
                  const isPresent = record?.status === "Present";

                  return (
                    <td key={`${student.id}-${classDate}`} className="px-3 py-2 text-center">
                      {!isApplicableForStudent ? (
                        <span className="inline-flex rounded-full bg-zinc-200 px-2 py-1 text-xs font-medium text-zinc-600">
                          ×
                        </span>
                      ) : record ? (
                        <button
                          type="button"
                          onClick={() => toggleAttendance(student.id, classDate)}
                          className={
                            isPresent
                              ? "inline-flex rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-200"
                              : "inline-flex rounded-full bg-rose-100 px-2 py-1 text-xs font-medium text-rose-700 hover:bg-rose-200"
                          }
                        >
                          {isPresent ? "P" : "A"}
                        </button>
                      ) : (
                        <span className="text-zinc-300">-</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

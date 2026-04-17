"use client";

import { useMemo, useState } from "react";
import { attendanceRecords, students } from "@/lib/mockData";
import { AttendanceRecord } from "@/types";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
});

function toSortedUniqueDates(records: AttendanceRecord[]) {
  return Array.from(new Set(records.map((record) => record.classDate))).sort(
    (a, b) => new Date(a).getTime() - new Date(b).getTime(),
  );
}

function nextAttendanceId(records: AttendanceRecord[]) {
  const maxId = records.reduce((max, record) => {
    const numeric = Number(record.id.replace("a-", ""));
    return Number.isNaN(numeric) ? max : Math.max(max, numeric);
  }, 0);

  return `a-${String(maxId + 1).padStart(3, "0")}`;
}

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>(attendanceRecords);
  const [newClassDate, setNewClassDate] = useState("");

  const classDates = useMemo(() => toSortedUniqueDates(records), [records]);

  const attendanceByStudentAndDate = useMemo(
    () => new Map(records.map((record) => [`${record.studentId}-${record.classDate}`, record])),
    [records],
  );

  function toggleAttendance(studentId: string, classDate: string) {
    setRecords((current) =>
      current.map((record) => {
        if (record.studentId !== studentId || record.classDate !== classDate) {
          return record;
        }

        const isPresent = record.status === "Present";
        return {
          ...record,
          status: isPresent ? "Absent" : "Present",
          hours: isPresent ? 0 : 1,
        };
      }),
    );
  }

  function addNewDate() {
    if (!newClassDate) {
      return;
    }

    const alreadyExists = classDates.includes(newClassDate);
    if (alreadyExists) {
      return;
    }

    setRecords((current) => {
      let nextId = nextAttendanceId(current);
      const additions: AttendanceRecord[] = students.map((student) => {
        const newRecord: AttendanceRecord = {
          id: nextId,
          studentId: student.id,
          classDate: newClassDate,
          hours: 0,
          status: "Absent",
        };

        const nextNumeric = Number(nextId.replace("a-", "")) + 1;
        nextId = `a-${String(nextNumeric).padStart(3, "0")}`;
        return newRecord;
      });

      return [...current, ...additions];
    });

    setNewClassDate("");
  }

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-zinc-900">Attendance</h1>
      <p className="mt-1 text-zinc-600">
        Student-wise attendance with all class dates in columns. Click any cell to edit P/A.
      </p>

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
          disabled={!newClassDate || classDates.includes(newClassDate)}
        >
          Add Date
        </button>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-600">
            <tr>
              <th className="sticky left-0 bg-white px-3 py-2 font-medium">Student</th>
              {classDates.map((classDate) => (
                <th key={classDate} className="px-3 py-2 text-center font-medium whitespace-nowrap">
                  {dateFormatter.format(new Date(classDate))}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b border-zinc-100">
                <td className="sticky left-0 bg-white px-3 py-2 font-medium text-zinc-900">
                  {student.name}
                </td>
                {classDates.map((classDate) => {
                  const record = attendanceByStudentAndDate.get(`${student.id}-${classDate}`);
                  const isPresent = record?.status === "Present";

                  return (
                    <td key={`${student.id}-${classDate}`} className="px-3 py-2 text-center">
                      {record ? (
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

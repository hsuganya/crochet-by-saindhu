"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HOURLY_RATE_INR } from "@/lib/constants";
import { getAttendanceRecords, getStudents } from "@/lib/firestoreData";
import { AttendanceRecord, Student } from "@/types";

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [loadedStudents, loadedAttendance] = await Promise.all([
          getStudents(),
          getAttendanceRecords(),
        ]);
        setStudents(loadedStudents);
        setAttendanceRecords(loadedAttendance);
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : "Failed to load dashboard from Firebase.",
        );
      }
    }

    void loadDashboardData();
  }, []);

  const presentCount = useMemo(
    () => attendanceRecords.filter((record) => record.status === "Present").length,
    [attendanceRecords],
  );
  const totalInvoiceAmount = useMemo(
    () => attendanceRecords.reduce((sum, record) => sum + record.hours * HOURLY_RATE_INR, 0),
    [attendanceRecords],
  );

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-zinc-600">
          Manage students, attendance, and invoices at ₹{HOURLY_RATE_INR}/hour.
        </p>
        {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-zinc-500">Students</p>
          <p className="mt-2 text-3xl font-semibold">{students.length}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-zinc-500">Present Entries</p>
          <p className="mt-2 text-3xl font-semibold">{presentCount}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-zinc-500">Total Invoice Amount</p>
          <p className="mt-2 text-3xl font-semibold">₹{totalInvoiceAmount}</p>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/students"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Manage Students
          </Link>
          <Link
            href="/attendance"
            className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Manage Attendance
          </Link>
          <Link
            href="/invoices"
            className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Manage Invoices
          </Link>
        </div>
      </section>
    </div>
  );
}

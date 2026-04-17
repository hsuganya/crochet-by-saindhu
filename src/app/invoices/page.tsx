"use client";

import { useEffect, useMemo, useState } from "react";
import { HOURLY_RATE_INR } from "@/lib/constants";
import { getAttendanceRecords, getStudents } from "@/lib/firestoreData";
import { AttendanceRecord, Student } from "@/types";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function InvoicesPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadInvoiceData() {
      try {
        const [loadedStudents, loadedAttendance] = await Promise.all([
          getStudents(),
          getAttendanceRecords(),
        ]);
        setStudents(loadedStudents);
        setAttendanceRecords(loadedAttendance);
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : "Failed to load invoices from Firebase.",
        );
      }
    }

    void loadInvoiceData();
  }, []);

  const totalHoursByStudent = useMemo(
    () =>
      attendanceRecords.reduce<Map<string, number>>((accumulator, record) => {
        const currentHours = accumulator.get(record.studentId) ?? 0;
        accumulator.set(record.studentId, currentHours + record.hours);
        return accumulator;
      }, new Map()),
    [attendanceRecords],
  );

  const invoiceSummary = useMemo(
    () =>
      students.map((student) => {
        const totalHours = totalHoursByStudent.get(student.id) ?? 0;
        return {
          studentId: student.id,
          studentName: student.name,
          totalHours,
          amountInr: totalHours * HOURLY_RATE_INR,
        };
      }),
    [students, totalHoursByStudent],
  );

  const grandTotal = useMemo(
    () => invoiceSummary.reduce((sum, item) => sum + item.amountInr, 0),
    [invoiceSummary],
  );

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-zinc-900">Invoices</h1>
      <p className="mt-1 text-zinc-600">
        Overall invoice amount per student, generated from attendance hours.
      </p>
      {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-600">
            <tr>
              <th className="px-3 py-2 font-medium">Student</th>
              <th className="px-3 py-2 font-medium">Total Hours</th>
              <th className="px-3 py-2 font-medium">Hourly Rate</th>
              <th className="px-3 py-2 font-medium">Overall Amount to Pay</th>
            </tr>
          </thead>
          <tbody>
            {invoiceSummary.map((invoice) => (
              <tr key={invoice.studentId} className="border-b border-zinc-100">
                <td className="px-3 py-2 text-zinc-900">{invoice.studentName}</td>
                <td className="px-3 py-2 text-zinc-700">{invoice.totalHours}</td>
                <td className="px-3 py-2 text-zinc-700">{inrFormatter.format(HOURLY_RATE_INR)}</td>
                <td className="px-3 py-2 font-medium text-zinc-900">
                  {inrFormatter.format(invoice.amountInr)}
                </td>
              </tr>
            ))}
            <tr className="bg-zinc-50">
              <td className="px-3 py-2 font-semibold text-zinc-900">Total</td>
              <td className="px-3 py-2 text-zinc-500">-</td>
              <td className="px-3 py-2 text-zinc-500">-</td>
              <td className="px-3 py-2 font-semibold text-zinc-900">
                {inrFormatter.format(grandTotal)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

import Link from "next/link";
import { attendanceRecords, HOURLY_RATE_INR, invoices, students } from "@/lib/mockData";

const presentCount = attendanceRecords.filter((record) => record.status === "Present").length;
const pendingInvoices = invoices.filter((invoice) => invoice.status === "Pending").length;
const totalInvoiceAmount = invoices.reduce((total, invoice) => total + invoice.amountInr, 0);

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-zinc-600">
          Manage students, attendance, and invoices at ₹{HOURLY_RATE_INR}/hour.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-zinc-500">Students</p>
          <p className="mt-2 text-3xl font-semibold">{students.length}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-zinc-500">Present Entries</p>
          <p className="mt-2 text-3xl font-semibold">{presentCount}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-zinc-500">Pending Invoices</p>
          <p className="mt-2 text-3xl font-semibold">{pendingInvoices}</p>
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

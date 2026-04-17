import { invoices, students } from "@/lib/mockData";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
});

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function studentNameById(studentId: string) {
  return students.find((student) => student.id === studentId)?.name ?? "Unknown";
}

export default function InvoicesPage() {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-zinc-900">Invoices</h1>
      <p className="mt-1 text-zinc-600">Track invoice amount and payment status.</p>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-600">
            <tr>
              <th className="px-3 py-2 font-medium">Month</th>
              <th className="px-3 py-2 font-medium">Student</th>
              <th className="px-3 py-2 font-medium">Hours</th>
              <th className="px-3 py-2 font-medium">Amount</th>
              <th className="px-3 py-2 font-medium">Due Date</th>
              <th className="px-3 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-zinc-100">
                <td className="px-3 py-2 text-zinc-700">{invoice.month}</td>
                <td className="px-3 py-2 text-zinc-900">{studentNameById(invoice.studentId)}</td>
                <td className="px-3 py-2 text-zinc-700">{invoice.totalHours}</td>
                <td className="px-3 py-2 text-zinc-900">{inrFormatter.format(invoice.amountInr)}</td>
                <td className="px-3 py-2 text-zinc-700">
                  {dateFormatter.format(new Date(invoice.dueDate))}
                </td>
                <td className="px-3 py-2">
                  <span
                    className={
                      invoice.status === "Paid"
                        ? "rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700"
                        : "rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700"
                    }
                  >
                    {invoice.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

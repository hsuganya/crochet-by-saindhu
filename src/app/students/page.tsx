import { students } from "@/lib/mockData";

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
});

export default function StudentsPage() {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-zinc-900">Students</h1>
      <p className="mt-1 text-zinc-600">All student entries for your crochet classes.</p>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-600">
            <tr>
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="px-3 py-2 font-medium">Joined</th>
              <th className="px-3 py-2 font-medium">Skill Level</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b border-zinc-100">
                <td className="px-3 py-2 text-zinc-900">{student.name}</td>
                <td className="px-3 py-2 text-zinc-700">
                  {dateFormatter.format(new Date(student.joinedOn))}
                </td>
                <td className="px-3 py-2 text-zinc-700">{student.skillLevel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

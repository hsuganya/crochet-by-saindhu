import { attendanceRecords, students } from "../src/lib/mockData";
import { seedStudentsAndAttendance } from "../src/lib/firestoreData";

async function main() {
  await seedStudentsAndAttendance(students, attendanceRecords);
  console.log(
    `Seeded Firebase with ${students.length} students and ${attendanceRecords.length} attendance records.`,
  );
}

main().catch((error) => {
  console.error("Failed to seed Firebase:", error);
  process.exit(1);
});

import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { AttendanceRecord, Student } from "@/types";

const studentsCollection = collection(db, "students");
const attendanceCollection = collection(db, "attendance");

export async function getStudents(): Promise<Student[]> {
  const snapshot = await getDocs(studentsCollection);
  return snapshot.docs.map((studentDoc) => studentDoc.data() as Student);
}

export async function getAttendanceRecords(): Promise<AttendanceRecord[]> {
  const snapshot = await getDocs(attendanceCollection);
  return snapshot.docs.map((attendanceDoc) => attendanceDoc.data() as AttendanceRecord);
}

export async function saveAttendanceRecord(record: AttendanceRecord) {
  await setDoc(doc(attendanceCollection, record.id), record);
}

export async function saveStudent(student: Student) {
  await setDoc(doc(studentsCollection, student.id), student);
}

export async function updateAttendanceStatus(
  id: string,
  status: AttendanceRecord["status"],
  hours: number,
) {
  await updateDoc(doc(attendanceCollection, id), { status, hours });
}

export async function updateStudent(student: Student) {
  await updateDoc(doc(studentsCollection, student.id), {
    name: student.name,
    joinedOn: student.joinedOn,
    skillLevel: student.skillLevel,
  });
}

export async function seedStudentsAndAttendance(
  students: Student[],
  attendance: AttendanceRecord[],
) {
  const batch = writeBatch(db);

  for (const student of students) {
    batch.set(doc(studentsCollection, student.id), student);
  }
  for (const record of attendance) {
    batch.set(doc(attendanceCollection, record.id), record);
  }

  await batch.commit();
}

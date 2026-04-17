export type Student = {
  id: string;
  name: string;
  joinedOn: string;
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
};

export type AttendanceRecord = {
  id: string;
  studentId: string;
  classDate: string;
  hours: number;
  status: "Present" | "Absent";
};

export type Invoice = {
  id: string;
  studentId: string;
  month: string;
  totalHours: number;
  amountInr: number;
  dueDate: string;
  status: "Paid" | "Pending";
};

export interface Enrollment {
  userId: string;
  courseId: string;
  enrollmentDate?: Date; // אם הוספת שדה כזה ב-DB
}
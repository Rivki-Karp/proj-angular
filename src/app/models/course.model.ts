export interface CourseResponse {
  id: string;
  title: string;
  description: string;
  instructorName: string;
  imageUrl: string;
  duration: number;
  enrolledCount: number;
}

export interface PagedCourseResult {
  items: CourseResponse[];
  totalCount: number;
}
export interface StudentCourseResponse {
  id: string; // Guid
  title: string;
  description: string;
}

export interface CourseRequest {
  title: string;
  description: string;
}

export interface PagedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
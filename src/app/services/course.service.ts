import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { CourseResponse, StudentCourseResponse, CourseRequest, PagedResponse, PagedCourseResult } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
    private api = inject(ApiService);

    // החזרת רשימת קורסים כללית (CourseResponse)
    getAllCourses(page: number = 1, pageSize: number = 10): Observable<PagedCourseResult> {
    // בשיטה המקצועית, אנחנו מעבירים את הפרמטרים כאובייקט
    // ה-Base API כבר ידע להפוך את זה ל- ?page=1&pageSize=10
    return this.api.get<PagedCourseResult>('courses', { 
      page: page.toString(), 
      pageSize: pageSize.toString() 
    });
  }

    // הקורסים שלי (StudentCourseResponse)
    getMyCourses(): Observable<StudentCourseResponse[]> {
        return this.api.get<StudentCourseResponse[]>('enrollments/my-courses');
    }

    // הרשמה (POST ללא גוף, ה-ID ב-URL)
    enroll(courseId: string): Observable<void> {
        return this.api.post<void>(`enrollments/enroll/${courseId}`);
    }

    // יצירת קורס (אדמין - CreateCourseRequest)
    createCourse(course: CourseRequest): Observable<CourseResponse> {
        return this.api.post<CourseResponse>('courses', course);
    }
}
import { signalStore, withState, withMethods, patchState, withComputed } from '@ngrx/signals';
import { computed, inject } from '@angular/core';
import { CourseResponse, StudentCourseResponse } from '../models/course.model';
import { CourseService } from '../services/course.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { pipe, switchMap, tap } from 'rxjs';
import { tapResponse } from '@ngrx/operators';

export interface CourseState {
  allCourses: CourseResponse[];
  myCourses: StudentCourseResponse[]; // הוספתי חזרה
  currentPage: number;
  totalCount: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: CourseState = {
  allCourses: [],
  myCourses: [],
  currentPage: 1,
  totalCount: 0,
  isLoading: false,
  error: null,
};

export const CourseStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed((store) => ({
    myCoursesCount: computed(() => store.myCourses().length),
    hasCourses: computed(() => store.myCourses().length > 0)
  })),

  withMethods((store, courseService = inject(CourseService)) => {

    const loadMyCourses = rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap(() => courseService.getMyCourses().pipe(
          tapResponse({
            next: (courses) => patchState(store, { myCourses: courses, isLoading: false }),
            error: (err: any) => patchState(store, { error: err.message, isLoading: false })
          })
        ))
      )
    );

    // הוספתי const וסידרתי את הלוגיקה
    const loadCoursesPage = rxMethod<{ page: number; pageSize: number }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap(({ page, pageSize }) => courseService.getAllCourses(page, pageSize).pipe(
          tapResponse({
            next: (response) => patchState(store, {
              // אם זה עמוד 1, מחליפים את הכל. אם לא, משרשרים (Load More)
              allCourses: page === 1 ? response.items : [...store.allCourses(), ...response.items],

              totalCount: response.totalCount,
              currentPage: page, // שמירת העמוד הנוכחי בסיגנל
              isLoading: false
            }),
            error: (err: any) => patchState(store, { error: err.message, isLoading: false })
          })
        ))
      )
    );

    const enroll = rxMethod<string>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((courseId) => courseService.enroll(courseId).pipe(
          tapResponse({
            next: () => {
              patchState(store, { isLoading: false });
              loadMyCourses();
            },
            error: (err: any) => patchState(store, { error: err.message, isLoading: false })
          })
        ))
      )
    );

    return {
      loadMyCourses,
      loadCoursesPage,
      enroll,
      clearStore() {
        patchState(store, initialState);
      }
    };
  })
);
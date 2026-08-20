import { COURSE_CATALOG, CourseCatalogItem, CourseDetail } from "./courses";
import { pythonCourse } from "./pythonCourse";

export const coursesMap: Record<string, CourseDetail> = {
  python: pythonCourse,
};

export function getCourse(id: string): CourseDetail | undefined {
  return coursesMap[id];
}

export { COURSE_CATALOG };
export type { CourseCatalogItem, CourseDetail };

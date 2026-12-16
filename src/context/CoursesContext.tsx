import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { instance } from "../http/instance";
import { useUser } from "./UserContext";

interface IconType {
  course_id: number;
  icon_number: number;
  id: number;
  icon_path: string;
  icon_text: string;
  icon_title: string;
}

export interface FileType {
  file_path: string;
  id: number;
  instruction_id: number;
  file_name: string;
  file_type: string;
  file_size: number;
}

export interface LectureContentType {
  a_id: number;
  a_type: "text" | "present" | "audio" | "video" | "file" | "link" | "picture";
  a_title: string;
  a_number: 1;
  a_text: string;
  hiden: false;
  downloadAllowed?: boolean;
  files?: {
    filename: string;
    file_size: number;
    file_path: string;
    file_id: number;
    download_allowed?: boolean;
    file_description?: string | null;
  }[];
  links?: {
    link_id: number;
    link: string;
    anchor: string;
  }[];
}

export interface TestContentType {
  q_id: number;
  q_text: string;
  q_number: number;
  q_score: number;
  q_type:
    | "test"
    | "multiple_choice"
    | "answer_with_photo"
    | "question_with_photo"
    | "matching"
    | "boolean";
  hidden: boolean;
  image_path: null | string;
  count_correct?: number;
  answers:
    | {
        a_id: number;
        a_text: string;
        is_correct: boolean;
        image_path?: string;
      }[]
    | {
        left?: { value: string; id: number }[];
        right?: { value: string; uuid: string }[];
      }[];
}

export interface LectureDataType {
  lecture_id?: number;
  lecture_speeches?: string[];
  attributes: LectureContentType[];
}

export type TestDataType = {
  test_id?: number;
  score: number;
  attempts: number;
  questions: TestContentType[];
  my_attempt_id?: number;
  timer: number;
};

export type ExamDataType = {
  exam_id: number;
  min_score: number;
  my_score?: number;
  score: number;
  timer: number;
  attempts: number;
  my_attempt_id?: number;
  questions: TestContentType[];
};

export type LessonDataUnionType = LectureDataType | TestDataType | ExamDataType;

export type LessonStatus = "completed" | "active" | "blocked";

export interface LessonType {
  course_id: number;
  description: string;
  id: number;
  image_path: string;
  is_published: boolean;
  number: number;
  scheduled_time: number;
  title: string;
  type: "test" | "lecture" | "exam";
  status?: LessonStatus;
  count_questions?: number;
  lessonData?: LessonDataUnionType;
  score: number | null;
}

export interface CourseType {
  id: number;
  bought: boolean | null;
  title: string;
  about_text?: string;
  skills_text?: string;
  intro_text?: string;
  about_main_text?: string;
  c_credits?: number;
  c_award?: string;
  c_duration?: number;
  c_language?: string;
  c_level?: string;
  c_type?: string;
  category_id: number;
  icons?: IconType[];
  image_path: string;
  is_published: boolean;
  lessons: LessonType[];
  old_price?: number;
  price: number;
  quantity_lecture: number;
  quantity_test: number;
  progress?: number;
  grade?: number;
  type: "short" | "long";
}

export type CategoryIconType = {
  id: number;
  is_main: boolean;
  path: string;
};

export interface CategoryType {
  id: number;
  title: string;
  description?: string;
  certificate_info?: string;
  image_path: string;
  discount?: number;
  icons: CategoryIconType[];
  brand_icon: string;
  brand_color: string;
}

export interface InstructionType {
  type: "general" | "course";
  name: string;
  text: string;
  category_id: null | number;
  id: number;
  title: string;
  last_update: string;
  files: FileType[];
}

interface CoursesContextType {
  courses: CourseType[];
  categories: CategoryType[];
  instructions: {
    general: InstructionType[];
    courses: InstructionType[];
  };
  courseCountByCategory: Map<number, number>;
  getAllCategories: () => Promise<void>;
  getAllCourses: () => Promise<void>;
  getCourseDetailById: (courseId: string | number) => Promise<void>;
  getLessonById: (
    lessonId: string | number,
    courseId: number | string,
  ) => Promise<void>;
  confirmLecture: (lessonId: number) => Promise<void>;
}

interface CoursesProviderType {
  children: React.ReactNode;
}

const CoursesContext = createContext<CoursesContextType | undefined>(undefined);

export const useCourses = () => useContext(CoursesContext);

export const CoursesProvider: React.FC<CoursesProviderType> = ({
  children,
}) => {
  const accessToken = useUser()?.user.accessToken;
  const isTokenInit = useUser()?.user.isTokenInit;
  const [courses, setCourses] = useState<CourseType[]>([]);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [instructions, setInstruction] = useState<{
    general: InstructionType[];
    courses: InstructionType[];
  }>({
    general: [],
    courses: [],
  });

  const getAllCategories = async () => {
    try {
      const response = await instance.get<CategoryType[]>("/category/all");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const getAllCourses = async () => {
    try {
      const response = await instance.get<CourseType[]>("/course/all");
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const getCourseDetailById = async (courseId: number | string) => {
    try {
      const data = (await instance.get(`/course/get/${courseId}`)).data;
      setCourses((prev) => [
        ...prev.filter((course) => course.id !== data.id),
        { ...data },
      ]);
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  const getLessonById = async (
    lessonId: number | string,
    courseId: number | string,
  ) => {
    try {
      if (!instance.defaults.headers["Authorization"]) {
        return;
      }
      const data = (await instance.get(`/lesson/get/${lessonId}`)).data;
      setCourses((prev: CourseType[]) => {
        const otherCourses = prev.filter((course) => course.id !== +courseId);
        const targetCourse = prev.find((course) => course.id === +courseId);
        if (targetCourse) {
          const updatedLessons = targetCourse.lessons.map((lesson) => {
            if (lesson.id === +lessonId) {
              return {
                ...lesson,
                lessonData:
                  data.type === "lecture"
                    ? data.lecture_info
                    : data[`${data.type}_data`],
              };
            }
            return lesson;
          });
          const updatedTargetCourse = {
            ...targetCourse,
            lessons: updatedLessons,
          };
          return [...otherCourses, updatedTargetCourse];
        }
        return prev;
      });
    } catch (error) {
      console.log(error);
    }
  };

  const confirmLecture = async (lessonId: number) => {
    try {
      const response = await instance.post("/lecture/confirm", null, {
        params: { lesson_id: lessonId },
      });
      if (response.status === 200) {
        const updatedCourses = courses.map((course) => {
          let lessonNumber = 0;
          if (course.lessons.find((lesson) => lesson.id === lessonId)) {
            const updatedLessons = course.lessons.map((lesson) => {
              if (lesson.id === lessonId) {
                lessonNumber = lesson.number;
                return { ...lesson, status: "completed" };
              }
              if (lessonNumber !== 0 && lesson.number === lessonNumber + 1) {
                return { ...lesson, status: "active" };
              }
              return lesson;
            });

            return { ...course, lessons: updatedLessons };
          }
          return course;
        });
        setCourses(updatedCourses as CourseType[]);
      }
    } catch (error) {
      throw error;
    }
  };

  const courseCountByCategory = useMemo(() => {
    const map = new Map<number, number>();
    courses.forEach(({ category_id }) =>
      map.set(category_id, (map.get(category_id) ?? 0) + 1),
    );
    return map;
  }, [courses]);

  useEffect(() => {
    const getGeneralInstruction = async () => {
      try {
        const response = await instance.get<InstructionType[]>(
          "/instruction/general",
        );
        setInstruction((prev) => ({
          general: response.data,
          courses: prev.courses,
        }));
      } catch (error) {
        console.error("Error fetching general instructions:", error);
      }
    };

    getAllCategories();
    getGeneralInstruction();
  }, []);

  useEffect(() => {
    if (!isTokenInit) return;

    const getCoursesInstructions = async () => {
      try {
        const response = await instance.get<InstructionType[]>(
          "/instruction/courses",
        );
        setInstruction((prev) => ({
          ...prev,
          courses: response.data,
        }));
      } catch (error) {
        console.error("Error fetching courses instructions:", error);
      }
    };

    const initAppData = async () => {
      if (accessToken) {
        instance.defaults.headers.Authorization = `Bearer ${accessToken}`;
      }
      await getAllCourses();

      if (accessToken) {
        await getCoursesInstructions();
      }
    };

    initAppData();
  }, [accessToken, isTokenInit]);

  return (
    <CoursesContext.Provider
      value={{
        courses,
        categories,
        instructions,
        courseCountByCategory,
        getAllCategories,
        getAllCourses,
        getCourseDetailById,
        getLessonById,
        confirmLecture,
      }}
    >
      {children}
    </CoursesContext.Provider>
  );
};

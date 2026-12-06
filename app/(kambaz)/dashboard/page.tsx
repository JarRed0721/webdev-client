"use client";

import { useCallback, useEffect, useState } from "react";
import "@/app/labs/lab2/tailwind/utilities.css";
import * as client from "../courses/client";
import CourseCard from "./CourseCard";
import { useAccountContext } from "../account/AccountContext";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";

const field =
  "mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5";

const loadDashboard = async (userId?: string) => {
  let all: Course[] = [];
  let ids: string[] = [];
  try {
    all = await client.fetchAllCourses();
  } catch {
    all = [];
  }
  if (userId) {
    try {
      const mine = await client.findMyCourses(userId);
      ids = mine.map((item) => item._id);
    } catch {
      ids = [];
    }
  }
  return { all, ids };
};

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [enrolledIds, setEnrolledIds] = useState<string[]>([]);
  const { currentUser } = useAccountContext();
  const userId = currentUser?._id;

  const reload = useCallback(async () => {
    const { all, ids } = await loadDashboard(userId);
    setCourses(all);
    setEnrolledIds(ids);
  }, [userId, setCourses]);

  useEffect(() => {
    const load = async () => {
      const { all, ids } = await loadDashboard(userId);
      setCourses(all);
      setEnrolledIds(ids);
    };
    load();
  }, [userId, setCourses]);

  const onAddCourse = async () => {
    const { _id, ...newCourse } = course;
    void _id;
    await client.createCourse({ ...newCourse, userId });
    await reload();
  };
  const onUpdateCourse = async () => {
    await client.updateCourse(course);
    await reload();
  };
  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    await reload();
  };
  const visibleCourses = courses;

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1> <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>
      <input
        className={field}
        placeholder="Course name"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <input
        className={field}
        placeholder="Course number"
        value={course.number}
        onChange={(e) => setCourse({ ...course, number: e.target.value })}
        id="wd-course-number"
      />
      <input
        type="date"
        className={field}
        value={String(course.startDate ?? "").slice(0, 10)}
        onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
        id="wd-course-start-date"
      />
      <textarea
        className={field}
        rows={3}
        placeholder="Course description"
        value={course.description}
        onChange={(e) => setCourse({ ...course, description: e.target.value })}
        id="wd-course-description"
      />
      <hr />
      <h2 id="wd-dashboard-published">{`Published Courses (${visibleCourses.length})`}</h2>{" "}
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {visibleCourses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            enrolledIds={enrolledIds}
            onChange={reload}
            onEdit={() => setCourse(c)}
            onDelete={() => onDeleteCourse(c._id)}
          />
        ))}
      </div>
    </div>
  );
}

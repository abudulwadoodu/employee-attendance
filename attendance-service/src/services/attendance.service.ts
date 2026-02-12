import { v4 as uuid } from "uuid"
import { Attendance } from "../models/attendance.model"
import { attendanceStore } from "../storage/attendance.store"

const isSameDay = (d1: Date, d2: Date) =>
  d1.toDateString() === d2.toDateString()

export const createAttendance = (
  employeeId: string,
  eventTimestamp: Date
): Attendance => {
  const sameDayEntries = attendanceStore.filter(
    a =>
      a.employeeId === employeeId &&
      isSameDay(a.eventTimestamp, eventTimestamp)
  )

  const attendance: Attendance = {
    id: uuid(),
    employeeId,
    eventTimestamp,
    createdAt: new Date(),
    type: sameDayEntries.length === 0 ? "PRIMARY" : "SECONDARY"
  }

  attendanceStore.push(attendance)
  return attendance
}

export const getAttendanceByEmployee = (employeeId: string) => {
  return attendanceStore.filter(a => a.employeeId === employeeId)
}

import { Request, Response } from "express"
import axios from "axios"
import { fetchEmployee } from "../services/employee.client"
import {
  createAttendance,
  getAttendanceByEmployee
} from "../services/attendance.service"

export const createAttendanceHandler = async (
  req: Request,
  res: Response
) => {
  const { employeeId, eventTimestamp } = req.body

  if (!employeeId || !eventTimestamp) {
    return res.status(400).json({ message: "Missing required fields" })
  }

  try {
    const employee = await fetchEmployee(employeeId)

    if (!employee.isActive) {
      return res.status(409).json({ message: "Employee is inactive" })
    }

    const attendance = createAttendance(
      employeeId,
      new Date(eventTimestamp)
    )

    res.status(201).json(attendance)
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      if (err.response?.status === 404) {
        return res.status(404).json({ message: "Employee not found" })
      }
      return res
        .status(503)
        .json({ message: "Employee service unavailable" })
    }

    res.status(500).json({ message: "Internal server error" })
  }
}

export const getAttendanceHandler = (req: Request, res: Response) => {
  const records = getAttendanceByEmployee(req.params.employeeId as string)
  res.json(records)
}

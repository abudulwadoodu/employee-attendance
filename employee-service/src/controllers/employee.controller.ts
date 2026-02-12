import { Request, Response } from "express"
import {
  createEmployee,
  getEmployeeById,
  getAllEmployees,
  deactivateEmployee
} from "../services/employee.service"

export const createEmployeeHandler = (req: Request, res: Response) => {
  const { name, email, department } = req.body

  if (!name || !email || !department) {
    return res.status(400).json({ message: "Missing required fields" })
  }

  const employee = createEmployee({
    name,
    email,
    department,
    isActive: true
  })

  res.status(201).json(employee)
}

export const getEmployeeHandler = (req: Request, res: Response) => {
  const employee = getEmployeeById(req.params.id as string)

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" })
  }

  res.json(employee)
}

export const listEmployeesHandler = (_: Request, res: Response) => {
  res.json(getAllEmployees())
}

export const deactivateEmployeeHandler = (req: Request, res: Response) => {
  const employee = deactivateEmployee(req.params.id as string)

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" })
  }

  res.json(employee)
}

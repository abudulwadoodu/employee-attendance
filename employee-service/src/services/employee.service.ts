import { v4 as uuid } from "uuid"
import { Employee } from "../models/employee.model"
import { employeeStore } from "../storage/employee.store"

export const createEmployee = (data: Omit<Employee, "id" | "createdAt">) => {
  const employee: Employee = {
    id: uuid(),
    createdAt: new Date(),
    ...data
  }

  employeeStore.set(employee.id, employee)
  return employee
}

export const getEmployeeById = (id: string) => {
  return employeeStore.get(id)
}

export const getAllEmployees = () => {
  return Array.from(employeeStore.values())
}

export const deactivateEmployee = (id: string) => {
  const employee = employeeStore.get(id)
  if (!employee) return null

  employee.isActive = false
  employeeStore.set(id, employee)
  return employee
}

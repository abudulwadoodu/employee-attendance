import { Router } from "express"
import {
  createEmployeeHandler,
  deactivateEmployeeHandler,
  getEmployeeHandler,
  listEmployeesHandler
} from "../controllers/employee.controller"

const router = Router()

router.post("/employees", createEmployeeHandler)
router.get("/employees/:id", getEmployeeHandler)
router.get("/employees", listEmployeesHandler)
router.patch("/employees/:id/deactivate", deactivateEmployeeHandler)


export default router

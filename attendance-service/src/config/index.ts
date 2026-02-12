export const config = {
  employeeServiceUrl:
    process.env.EMPLOYEE_SERVICE_URL || "http://localhost:3001",
  port: process.env.PORT || 3002
}

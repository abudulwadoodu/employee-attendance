export interface Attendance {
  id: string
  employeeId: string
  eventTimestamp: Date
  createdAt: Date
  type: "PRIMARY" | "SECONDARY"
}

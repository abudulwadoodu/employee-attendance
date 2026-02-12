import axios from "axios"
import { config } from "../config"


export const fetchEmployee = async (employeeId: string) => {
  const response = await axios.get(
    `${config.employeeServiceUrl}/employees/${employeeId}`,
    { timeout: 3000 }
  )
  return response.data
}

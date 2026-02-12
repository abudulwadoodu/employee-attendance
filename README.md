**Employee & Attendance Services**

This project consists of two independent backend services built using Node.js and TypeScript.
Each service can run on its own and communicates over HTTP when required.


**Services Overview**
1. Employee Service (Service A)  
   Responsible for managing employee master data.

2. Attendance Service (Service B)  
   Responsible for recording attendance for valid employees.  


**Setup Instructions**
Prerequisites  
  Node.js (v18 or later)  
  npm  

Step 1: Clone Source Code  
  git clone https://github.com/abudulwadoodu/employee-attendance.git  


Step 2: Install Dependencies  
  Employee Service  
    cd employee-service  
    npm install  
  
  Attendance Service  
    cd attendance-service  
    npm install    

  
Step 3: Start Services  
  Employee Service  
    cd employee-service  
    npm run dev  
  
  Attendance Service  
    cd attendance-service  
    npm run dev  


**API Endpoints**  
Employee Service (3001)  
  POST /employees  
  Creates a new employee record.  
  
  GET /employees  
  Retrieves the list of all employees.  
  
  GET /employees/:id  
  Fetches employee details by employee identifier.  
  
  PATCH /employees/:id/deactivate  
  Deactivates an employee (sets active status to false).  

Attendance Service (3002)  
  POST /attendance  
  Records an attendance event for an employee.  
  
  GET /attendance/:employeeId  
  Retrieves the complete attendance history for a given employee.  


**Service communication**  
Services communicate only via HTTP  


**Assumptions Made**  
In-memory storage  
  Data is cleared when the service restarts  

Attendance management  
  Attendance is allowed only if the employee exists and is active  
  More than one attendance entry is allowed per day  
  First entry of the day is marked as PRIMARY  
  Subsequent entries are marked as SECONDARY  



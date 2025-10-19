
const employees = [
  {
    id: 1,
    firstname: "Amit",
    email: "amit@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 1,
      completed: 0,
      failed: 0,
    },
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Prepare Report",
        taskDescription: "Prepare the monthly sales report.",
        taskDate: "2025-09-10",
        category: "Work",
        active: 1,
        newTask: 0,
        completed: 0,
        failed: 0,
      },
      {
        taskNumber: 2,
        taskTitle: "Team Meeting",
        taskDescription: "Attend project update meeting.",
        taskDate: "2025-09-12",
        category: "Meeting",
        active: 0,
        newTask: 1,
        completed: 0,
        failed: 0,
      },
    ],
  },
  {
    id: 2,
    firstname: "Priya",
    email: "priya@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 0,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Code Review",
        taskDescription: "Review teammate’s code.",
        taskDate: "2025-09-09",
        category: "Development",
        active: 1,
        newTask: 0,
        completed: 0,
        failed: 0,
      },
      {
        taskNumber: 2,
        taskTitle: "Bug Fixing",
        taskDescription: "Fix critical bugs in module.",
        taskDate: "2025-09-11",
        category: "Debugging",
        active: 0,
        newTask: 0,
        completed: 1,
        failed: 0,
      },
    ],
  },
  {
    id: 3,
    firstname: "Ravi",
    email: "ravi@example.com",
    password: "123",
    taskCount: {
      active: 0,
      newTask: 1,
      completed: 0,
      failed: 0,
    },
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Database Backup",
        taskDescription: "Perform weekly database backup.",
        taskDate: "2025-09-13",
        category: "Database",
        active: 0,
        newTask: 1,
        completed: 0,
        failed: 0,
      },
    ],
  },
  {
    id: 4,
    firstname: "Neha",
    email: "neha@example.com",
    password: "123",
    taskCount: {
      active: 0,
      newTask: 0,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "UI Design",
        taskDescription: "Create mockups for new feature.",
        taskDate: "2025-09-14",
        category: "Design",
        active: 0,
        newTask: 0,
        completed: 1,
        failed: 0,
      },
      {
        taskNumber: 2,
        taskTitle: "Client Presentation",
        taskDescription: "Prepare presentation for client.",
        taskDate: "2025-09-16",
        category: "Presentation",
        active: 0,
        newTask: 0,
        completed: 0,
        failed: 1,
      },
    ],
  },
  {
    id: 5,
    firstname: "Arjun",
    email: "arjun@example.com",
    password: "123",
    taskCount: {
      active: 1,
      newTask: 0,
      completed: 0,
      failed: 0,
    },
    tasks: [
      {
        taskNumber: 1,
        taskTitle: "Testing Module",
        taskDescription: "Perform unit testing.",
        taskDate: "2025-09-15",
        category: "Testing",
        active: 1,
        newTask: 0,
        completed: 0,
        failed: 0,
      },
    ],
  },
];

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123",
  },
];

 export const setLocalStorage = () => {
   localStorage.setItem("employees", JSON.stringify(employees));
   localStorage.setItem("admin", JSON.stringify(admin));
 };
 export const getLocalStorage = () => {
   const employees = JSON.parse(localStorage.getItem("employees"));
   const admin = JSON.parse(localStorage.getItem("admin"));
   return { employees, admin };
 };

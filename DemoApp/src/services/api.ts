import axios from "axios";
import type { Employee, EmployeeInput, User, StoredUser } from "../types";

const API_BASE_URL = "http://localhost:5000/api/";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const employeeService = {
  getEmployees: async (): Promise<Employee[]> => {
    try {
      const response = await api.get("/employees");
      if (response.data.success) {
        return response.data.data;
      } else {
        return response.data;
      }
    } catch (error) {
      console.error("Error fetching employees:", error);
      throw error;
    }
  },

  createEmployee: async (employeeData: EmployeeInput): Promise<Employee> => {
    try {
      const dataToSend = {
        ...employeeData,
        phone: Number(employeeData.phone) || 0,
      };
      const response = await api.post("/employees", dataToSend);
      return response.data.data || response.data;
    } catch (error) {
      console.error("Error creating employee:", error);
      throw error;
    }
  },

  updateEmployee: async (
    id: number,
    employeeData: Partial<EmployeeInput>
  ): Promise<Employee> => {
    try {
      const dataToSend = employeeData.phone
        ? { ...employeeData, phone: Number(employeeData.phone) }
        : employeeData;
      const response = await api.put(`/employees/${id}`, dataToSend);
      return response.data.data || response.data;
    } catch (error) {
      console.error("Error updating employee:", error);
      throw error;
    }
  },

  deleteEmployee: async (id: number): Promise<boolean> => {
    try {
      await api.delete(`/employees/${id}`);
      return true;
    } catch (error) {
      console.error("Error deleting employee:", error);
      throw error;
    }
  },
};

export const userService = {
  getUsers: async (page = 1, limit = 10, search = ""): Promise<any> => {
    const response = await api.get(
      `/users?page=${page}&limit=${limit}&search=${search}`
    );
    return response.data.data;
  },

  getUserById: async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },
};

const STORAGE_KEYS = {
  USERS: "app_users",
  CURRENT_USER: "app_current_user",
};

const getStoredUsers = (): StoredUser[] => {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEYS.USERS);
  return stored ? JSON.parse(stored) : [];
};

const setStoredUsers = (users: StoredUser[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

const getStoredCurrentUser = () => {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return stored ? JSON.parse(stored) : null;
};

export const authService = {
  checkEmailExists: (email: string): boolean => {
    const users = getStoredUsers();
    return users.some(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );
  },

  signup: async (name: string, email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!name || !email || !password) {
      throw new Error("All fields are required");
    }

    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters long");
    }

    if (!/^\S+@\S+$/.test(email)) {
      throw new Error("Invalid email format");
    }

    if (authService.checkEmailExists(email)) {
      throw new Error("User with this email already exists");
    }

    const users = getStoredUsers();
    const newUser: StoredUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    setStoredUsers(users);

    return {
      success: true,
      message: "Account created successfully",
    };
  },

  login: async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    const users = getStoredUsers();
    const user = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const { password: _, ...userWithoutPassword } = user;

    return {
      success: true,
      user: {
        name: userWithoutPassword.name,
        email: userWithoutPassword.email,
      },
      token: "mock-jwt-token-" + Date.now(),
    };
  },

  logout: async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
    return { success: true };
  },
  getCurrentUser: () => {
    return getStoredCurrentUser();
  },
};

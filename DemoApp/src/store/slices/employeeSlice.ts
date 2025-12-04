import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Employee } from "../../types";
import { employeeService } from "../../services/api";

interface EmployeesState {
  employees: Employee[];
  loading: boolean;
  error: string | null;
  selectedEmployee: Employee | null;
}

const initialState: EmployeesState = {
  employees: [],
  loading: false,
  error: null,
  selectedEmployee: null,
};

export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",
  async (_, { rejectWithValue }) => {
    try {
      const employees = await employeeService.getEmployees(); // Changed service call
      return employees;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createEmployee = createAsyncThunk(
  "employees/createEmployee",
  async (employeeData: any, { rejectWithValue }) => {
    try {
      const newEmployee = await employeeService.createEmployee(employeeData);
      return newEmployee;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateEmployee = createAsyncThunk(
  "employees/updateEmployee",
  async ({ id, data }: { id: number; data: any }, { rejectWithValue }) => {
    try {
      const updatedEmployee = await employeeService.updateEmployee(id, data);
      return updatedEmployee;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  "employees/deleteEmployee",
  async (id: number, { rejectWithValue }) => {
    try {
      await employeeService.deleteEmployee(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const employeesSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    clearSelectedEmployee: (state) => {
      state.selectedEmployee = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchEmployees.fulfilled,
        (state, action: PayloadAction<Employee[]>) => {
          state.loading = false;
          state.employees = action.payload;
        }
      )
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(
        createEmployee.fulfilled,
        (state, action: PayloadAction<Employee>) => {
          state.employees.push(action.payload);
        }
      )

      .addCase(
        updateEmployee.fulfilled,
        (state, action: PayloadAction<Employee>) => {
          const index = state.employees.findIndex(
            (emp) => emp.id === action.payload.id
          );
          if (index !== -1) {
            state.employees[index] = {
              ...state.employees[index],
              ...action.payload,
            };
          }
        }
      )

      .addCase(
        deleteEmployee.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.employees = state.employees.filter(
            (emp) => emp.id !== action.payload
          );
        }
      );
  },
});

export const { clearSelectedEmployee } = employeesSlice.actions;
export default employeesSlice.reducer;

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface Employee {
  id: number;
  username: string;
  name: string;
  email: string;
  phone: bigint | number | string;
  company: string;
  website: string;
}

export interface EmployeeInput {
  username: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: {
    email: string;
    name: string;
  } | null;
  token: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  password: string; 
  createdAt: string;
}
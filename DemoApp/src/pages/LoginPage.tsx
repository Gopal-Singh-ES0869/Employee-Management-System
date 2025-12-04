import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { notifications } from "@mantine/notifications";
import { Container, Center } from "@mantine/core";
import type { LoginCredentials, SignupData } from "../types";
import { authService } from "../services/api";
import { loginSuccess } from "../store/slices/authSlice";
import Login from "../components/auth/Login";
import Signup from "../components/auth/Signup";
import type { AppDispatch } from "../store";

const LoginPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (credentials: LoginCredentials) => {
    setLoading(true);
    try {
      const result = await authService.login(
        credentials.email,
        credentials.password
      );
      if (result.success) {
        dispatch(loginSuccess(result));
        notifications.show({
          title: "Welcome back!",
          message: `Successfully logged in as ${result.user.name}`,
          color: "green",
        });
      }
    } catch (error: any) {
      notifications.show({
        title: "Login failed",
        message: error.message,
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (data: SignupData) => {
    setLoading(true);
    try {
      const result = await authService.signup(
        data.name,
        data.email,
        data.password
      );
      if (result.success) {
        notifications.show({
          title: "Account created successfully!",
          message: "Please login with your credentials",
          color: "green",
        });
        setIsLoginMode(true);
      }
    } catch (error: any) {
      notifications.show({
        title: "Signup failed",
        message: error.message,
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1497294815431-9365093b7331?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container size={420} my={40}>
        <Center>
          {isLoginMode ? (
            <Login
              onToggleMode={() => setIsLoginMode(false)}
              onSubmit={handleLogin}
              loading={loading}
            />
          ) : (
            <Signup
              onToggleMode={() => setIsLoginMode(true)}
              onSubmit={handleSignup}
              loading={loading}
            />
          )}
        </Center>
      </Container>
    </div>
  );
};

export default LoginPage;

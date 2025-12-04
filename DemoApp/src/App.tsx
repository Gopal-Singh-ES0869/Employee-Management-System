import { useSelector, useDispatch } from "react-redux";
import {
  MantineProvider,
  AppShell,
  Text,
  Group,
  Button,
  Menu,
  Avatar,
  UnstyledButton,
} from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { IconLogout, IconUser, IconDashboard } from "@tabler/icons-react";
import type { RootState, AppDispatch } from "./store";
import { logout } from "./store/slices/authSlice";
import { authService } from "./services/api";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";

function App() {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );
  const dispatch = useDispatch<AppDispatch>();

  const handleLogout = async () => {
    try {
      await authService.logout();
      dispatch(logout());
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (!isAuthenticated) {
    return (
      <MantineProvider>
        <Notifications />
        <LoginPage />
      </MantineProvider>
    );
  }

  return (
    <MantineProvider>
      <Notifications />
      <AppShell
        padding="md"
        navbar={{
          width: 300,
          breakpoint: "sm",
        }}
        header={{
          height: 60,
        }}
        styles={{
          main: {
            background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
            minHeight: "calc(100vh - 60px)",
          },
        }}
      >
        <AppShell.Navbar
          p="md"
          style={{
            background: "linear-gradient(180deg, #2c3e50 0%, #3498db 100%)",
          }}
        >
          <AppShell.Section grow>
            <UnstyledButton
              style={{
                display: "block",
                width: "100%",
                padding: "12px, 15px",
                borderRadius: "8px",
                color: "white",
                marginBottom: "8px",
                transition: "all 0.2s ease",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  transform: "translateX(5px)",
                },
              }}
            >
              <Group>
                <IconDashboard size={16} />
                <Text fw={500}>Dashboard</Text>
              </Group>
            </UnstyledButton>
            <UnstyledButton
              style={{
                display: "block",
                width: "100%",
                padding: "12px 15px",
                borderRadius: "8px",
                color: "white",
                marginBottom: "8px",
                transition: "all 0.2s ease",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  transform: "translateX(5px)",
                },
              }}
            >
              <Group>
                <IconUser size={16} />
                <Text fw={500}>Employees</Text>
              </Group>
            </UnstyledButton>
          </AppShell.Section>
        </AppShell.Navbar>

        <AppShell.Header
          p="md"
          style={{
            background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
            border: "none",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <Group justify="space-between" style={{ height: "100%" }}>
            <Text size="xl" fw={700} c="white">
              Employees Dashboard
            </Text>
            <Menu shadow="md" width={150} position="bottom-end">
              <Menu.Target>
                <Button
                  variant="light"
                  leftSection={
                    <Avatar
                      size={28}
                      radius="xl"
                      color="blue"
                      styles={{
                        placeholder: {
                          background:
                            "linear-gradient(45deg, #667eea, #764ba2)",
                        },
                      }}
                    >
                      {user?.name?.charAt(0).toUpperCase()}
                    </Avatar>
                  }
                  styles={{
                    root: {
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      color: "white",
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.3)",
                      },
                    },
                  }}
                >
                  {user?.name}
                </Button>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item
                  color="red"
                  leftSection={<IconLogout size={16} />}
                  onClick={handleLogout}
                >
                  Logout
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </AppShell.Header>

        <AppShell.Main>
          <Dashboard />
        </AppShell.Main>
      </AppShell>
    </MantineProvider>
  );
}

export default App;

import React from "react";
import { useForm } from "@mantine/form";
import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Title,
  Text,
  Anchor,
  Stack,
  LoadingOverlay,
  Box,
} from "@mantine/core";
import type { LoginCredentials } from "../../types";

interface LoginProps {
  onToggleMode: () => void;
  onSubmit: (credentials: LoginCredentials) => void;
  loading: boolean;
}

const Login: React.FC<LoginProps> = ({ onToggleMode, onSubmit, loading }) => {
  const form = useForm<LoginCredentials>({
    initialValues: {
      email: "",
      password: "",
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
    },
  });

  const handleSubmit = (values: LoginCredentials) => {
    onSubmit(values);
  };

  return (
    <Paper withBorder shadow="md" p={30} mt={30} radius="md" pos="relative">
      <Box pos="relative">
        <LoadingOverlay
          visible={loading}
          zIndex={1000}
          overlayProps={{ radius: "sm", blur: 2 }}
        />
        <Title order={2} ta="center" mb={20}>
          Welcome!
        </Title>
        <Text ta="center" c="dimmed" mb={30}>
          Sign in to your account to continue
        </Text>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              label="Email"
              placeholder="your@email.com"
              required
              {...form.getInputProps("email")}
            />
            <PasswordInput
              label="Password"
              placeholder="Your password"
              required
              {...form.getInputProps("password")}
            />
            <Button type="submit" fullWidth mt="xl" loading={loading}>
              Sign in
            </Button>
          </Stack>
        </form>

        <Text ta="center" mt="md">
          Don't have an account?{" "}
          <Anchor component="button" type="button" onClick={onToggleMode}>
            Sign up
          </Anchor>
        </Text>
      </Box>
    </Paper>
  );
};

export default Login;

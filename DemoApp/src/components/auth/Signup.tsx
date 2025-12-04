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
import type { SignupData } from "../../types";

interface SignupProps {
  onToggleMode: () => void;
  onSubmit: (data: SignupData) => void;
  loading: boolean;
}

const Signup: React.FC<SignupProps> = ({ onToggleMode, onSubmit, loading }) => {
  const form = useForm<SignupData>({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      name: (value) =>
        value.trim().length >= 2 ? null : "Name must be at least 2 characters",
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
      confirmPassword: (value, values) =>
        value === values.password ? null : "Passwords do not match",
    },
  });

  const handleSubmit = (values: SignupData) => {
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
          Create account
        </Title>
        <Text ta="center" c="dimmed" mb={30}>
          Sign up to get started with our application
        </Text>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              label="Name"
              placeholder="Your name"
              required
              {...form.getInputProps("name")}
            />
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
            <PasswordInput
              label="Confirm Password"
              placeholder="Confirm your password"
              required
              {...form.getInputProps("confirmPassword")}
            />
            <Button type="submit" fullWidth mt="xl" loading={loading}>
              Sign up
            </Button>
          </Stack>
        </form>

        <Text ta="center" mt="md">
          Already have an account?{" "}
          <Anchor component="button" type="button" onClick={onToggleMode}>
            Sign in
          </Anchor>
        </Text>
      </Box>
    </Paper>
  );
};

export default Signup;

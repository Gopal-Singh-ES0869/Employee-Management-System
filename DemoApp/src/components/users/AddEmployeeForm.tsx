import React, { useState } from "react";
import { useForm } from "@mantine/form";
import { useDispatch } from "react-redux";
import {
  Modal,
  TextInput,
  Button,
  Stack,
  LoadingOverlay,
  Box,
  Group,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { createEmployee } from "../../store/slices/employeeSlice";
import type { AppDispatch } from "../../store";
import type { EmployeeInput } from "../../types";

interface AddEmployeeFormProps {
  opened: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const AddEmployeeForm: React.FC<AddEmployeeFormProps> = ({
  opened,
  onClose,
  onSuccess,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);

  const form = useForm<EmployeeInput>({
    initialValues: {
      username: "",
      name: "",
      email: "",
      phone: "",
      company: "",
      website: "",
    },
    validate: {
      username: (value) =>
        value.length < 2 ? "Username must be at least 2 characters" : null,
      name: (value) =>
        value.length < 2 ? "Name must be at least 2 characters" : null,
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      phone: (value) =>
        value && !/^\d+$/.test(value)
          ? "Phone must contain only numbers"
          : null,
    },
  });

  const handleSubmit = async (values: EmployeeInput) => {
    setLoading(true);
    try {
      const dataToSend = {
        ...values,
        phone: values.phone ? Number(values.phone) : 0,
      };

      await dispatch(createEmployee(dataToSend)).unwrap();

      notifications.show({
        title: "Success",
        message: "Employee added successfully",
        color: "green",
        autoClose: 3000,
      });

      form.reset();
      onClose();

      if (onSuccess) {
        onSuccess();
      }
    } catch (error: any) {
      console.error("Failed to add employee:", error);

      notifications.show({
        title: "Error",
        message: error.message || "Failed to add employee",
        color: "red",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={() => {
        if (!loading) {
          onClose();
          form.reset();
        }
      }}
      title="Add New Employee"
      size="lg"
      centered
    >
      <Box pos="relative">
        <LoadingOverlay
          visible={loading}
          overlayProps={{ radius: "sm", blur: 2 }}
        />

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              label="Username"
              placeholder="johndoe"
              required
              {...form.getInputProps("username")}
              disabled={loading}
            />
            <TextInput
              label="Full Name"
              placeholder="John Doe"
              required
              {...form.getInputProps("name")}
              disabled={loading}
            />
            <TextInput
              label="Email"
              type="email"
              placeholder="john@example.com"
              required
              {...form.getInputProps("email")}
              disabled={loading}
            />
            <TextInput
              label="Phone"
              placeholder="1234567890"
              {...form.getInputProps("phone")}
              disabled={loading}
            />
            <TextInput
              label="Company"
              placeholder="Tech Corp"
              {...form.getInputProps("company")}
              disabled={loading}
            />
            <TextInput
              label="Website"
              placeholder="johndoe.dev"
              {...form.getInputProps("website")}
              disabled={loading}
            />

            <Group justify="flex-end" mt="md">
              <Button
                variant="outline"
                onClick={() => {
                  onClose();
                  form.reset();
                }}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" loading={loading}>
                Add Employee
              </Button>
            </Group>
          </Stack>
        </form>
      </Box>
    </Modal>
  );
};

export default AddEmployeeForm;

import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Modal,
  TextInput,
  Button,
  Group,
  Stack,
  LoadingOverlay,
  Box,
} from "@mantine/core";
import { updateEmployee } from "../../store/slices/employeeSlice";
import type { AppDispatch } from "../../store";
import type { Employee } from "../../types";

interface EditEmployeeModalProps {
  opened: boolean;
  onClose: () => void;
  employee: Employee | null;
  onSuccess?: () => void;
}

const EditEmployeeModal: React.FC<EditEmployeeModalProps> = ({
  opened,
  onClose,
  employee,
  onSuccess,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    website: "",
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        username: employee.username || "",
        name: employee.name || "",
        email: employee.email || "",
        phone: employee.phone?.toString() || "",
        company: employee.company || "",
        website: employee.website || "",
      });
    }
  }, [employee]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!employee) return;

    setLoading(true);
    try {
      const dataToSend = {
        ...formData,
        phone: formData.phone ? Number(formData.phone) : undefined,
      };

      await dispatch(
        updateEmployee({
          id: employee.id,
          data: dataToSend,
        })
      ).unwrap();

      onClose();
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Failed to update employee:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange =
    (field: keyof typeof formData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  return (
    <Modal
      opened={opened && !!employee}
      onClose={onClose}
      title={`Edit Employee: ${employee?.name}`}
      size="lg"
      centered
    >
      <Box pos="relative">
        <LoadingOverlay
          visible={loading}
          overlayProps={{ radius: "sm", blur: 2 }}
        />

        <form onSubmit={handleSubmit}>
          <Stack>
            <TextInput
              label="Username"
              placeholder="johndoe"
              value={formData.username}
              onChange={handleInputChange("username")}
              required
            />
            <TextInput
              label="Full Name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleInputChange("name")}
              required
            />
            <TextInput
              label="Email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleInputChange("email")}
              required
            />
            <TextInput
              label="Phone"
              placeholder="1234567890"
              value={formData.phone}
              onChange={handleInputChange("phone")}
              error={
                formData.phone && !/^\d+$/.test(formData.phone)
                  ? "Phone must contain only numbers"
                  : undefined
              }
            />
            <TextInput
              label="Company"
              placeholder="Tech Corp"
              value={formData.company}
              onChange={handleInputChange("company")}
            />
            <TextInput
              label="Website"
              placeholder="johndoe.dev"
              value={formData.website}
              onChange={handleInputChange("website")}
            />

            <Group justify="flex-end" mt="md">
              <Button variant="outline" onClick={onClose} disabled={loading}>
                Cancel
              </Button>
              <Button type="submit" loading={loading}>
                Update Employee
              </Button>
            </Group>
          </Stack>
        </form>
      </Box>
    </Modal>
  );
};

export default EditEmployeeModal;

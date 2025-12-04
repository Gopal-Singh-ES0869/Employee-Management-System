import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import EditEmployeeModal from "../users/EditEmployeeModal";
import AddEmployeeForm from "../users/AddEmployeeForm";
import {
  Table,
  Paper,
  Title,
  LoadingOverlay,
  Avatar,
  Text,
  Group,
  Badge,
  ActionIcon,
  Box,
  Button,
  Flex,
} from "@mantine/core";
import {
  IconMail,
  IconPhone,
  IconWorld,
  IconEdit,
  IconTrash,
  IconPlus,
} from "@tabler/icons-react";
import type { AppDispatch, RootState } from "../../store";
import {
  fetchEmployees,
  deleteEmployee,
} from "../../store/slices/employeeSlice";
import type { Employee } from "../../types";
import { notifications } from "@mantine/notifications";
const UserTable: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { employees, loading, error } = useSelector(
    (state: RootState) => state.employees
  );

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );

  const handleEditClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    setEditModalOpen(true);
  };

  const handleEditSuccess = () => {
    dispatch(fetchEmployees());
    notifications.show({
      title: "Success",
      message: "Employee udated successfully",
      color: "green",
      autoClose: 3000,
    });
  };

  const handleAddSuccess = () => {
    dispatch(fetchEmployees());
  };

  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await dispatch(deleteEmployee(id)).unwrap();
      } catch (error) {
        console.error("Failed to delete employee:", error);
      }
    }
  };

  if (error) {
    return (
      <Paper p="md" withBorder>
        <Text c="red">Error loading employees: {error}</Text>
      </Paper>
    );
  }

  const rows = [...employees]
    .sort((a, b) => a.id - b.id)
    .map((employee: Employee) => (
      <Table.Tr key={employee.id}>
        <Table.Td>
          <Group gap="sm">
            <Avatar
              size={40}
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${employee.username}`}
              radius={40}
            />
            <div>
              <Text fz="sm" fw={400}>
                {employee.name}
              </Text>
              <Text fz="sm" fw={400} c="dimmed">
                @{employee.username}
              </Text>
            </div>
          </Group>
        </Table.Td>
        <Table.Td>
          <Group gap={5}>
            <IconMail size={16} />
            <Text fz="sm">{employee.email}</Text>
          </Group>
        </Table.Td>
        <Table.Td>
          <Group gap={5}>
            <IconPhone size={15} />
            <Text fz="sm">
              {employee.phone ? employee.phone.toString() : "N/A"}
            </Text>
          </Group>
        </Table.Td>
        <Table.Td>
          <Badge variant="light" color="blue">
            {employee.company}
          </Badge>
        </Table.Td>
        <Table.Td>
          <Group gap={3}>
            <IconWorld size={15} />
            <Text fz="sm">{employee.website}</Text>
          </Group>
        </Table.Td>
        <Table.Td>
          <Group gap="xs">
            <ActionIcon
              variant="subtle"
              color="orange"
              onClick={() => handleEditClick(employee)}
            >
              <IconEdit size={16} />
            </ActionIcon>
            <ActionIcon
              variant="subtle"
              color="red"
              onClick={() => handleDelete(employee.id)}
            >
              <IconTrash size={16} />
            </ActionIcon>
          </Group>
        </Table.Td>
      </Table.Tr>
    ));

  return (
    <>
      <Paper withBorder p="md" pos="relative">
        <Box pos="relative">
          <LoadingOverlay
            visible={loading}
            zIndex={1000}
            overlayProps={{ radius: "sm", blur: 2 }}
          />

          <Flex justify="space-between" align="center" mb="md">
            <Title order={2}>Employees</Title>
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={() => setAddModalOpen(true)}
              color="green"
            >
              Add Employee
            </Button>
          </Flex>

          <Table.ScrollContainer minWidth={800}>
            <Table verticalSpacing="sm">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Employee</Table.Th>
                  <Table.Th>Email</Table.Th>
                  <Table.Th>Phone</Table.Th>
                  <Table.Th>Company</Table.Th>
                  <Table.Th>Website</Table.Th>
                  <Table.Th>Actions</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>{rows}</Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Box>
      </Paper>

      <EditEmployeeModal
        opened={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedEmployee(null);
        }}
        employee={selectedEmployee}
        onSuccess={handleEditSuccess}
      />

      <AddEmployeeForm
        opened={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSuccess={handleAddSuccess}
      />
    </>
  );
};

export default UserTable;

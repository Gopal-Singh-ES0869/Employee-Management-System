import React from "react";
import { Container } from "@mantine/core";
import UserTable from "../components/users/UserTable";
const Dashboard: React.FC = () => {
  return (
    <Container size="xl" py="xl">
      <UserTable />
    </Container>
  );
};
export default Dashboard;

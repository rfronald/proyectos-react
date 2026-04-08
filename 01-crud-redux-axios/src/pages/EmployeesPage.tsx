import { Box, Stack } from "@mui/material";
import { PageHeader } from "../components/layout/PageHeader";
import { EmployeeToolbar } from "../components/employees/EmployeeToolbar";
import { EmployeesTable } from "../components/employees/EmployeesTable";
import { EmployeeFormDialog } from "../components/employees/EmployeeFormDialog";
import type { EmployeeId } from "../features/employees/types";
import { useState } from "react";

export const EmployeesPage = () => {
  const [toggleForm, setToggleForm] = useState<boolean>(false);
  const [selectedEmployeeId, setSelectedEmployeeId] =
    useState<EmployeeId | null>(null);
  const [page, setPage] = useState(0);
  const openForm = () => setToggleForm(true);
  const closeForm = () => {
    setToggleForm(false);
    setSelectedEmployeeId(null);
  };

  return (
    <Box
      sx={{
        background: "#F5F7FB",
        px: { xs: 2, md: "5rem", xl: "10rem" },
        py: 2,
        width: "100vw",
        height: "100vh",
        overflow: "auto",
      }}
    >
      <Stack spacing={2}>
        <EmployeeFormDialog
          key={selectedEmployeeId ?? "new"}
          toggleForm={toggleForm}
          closeForm={closeForm}
          selectedEmployeeId={selectedEmployeeId}
        />
        <PageHeader />
        <EmployeeToolbar openForm={openForm} setPage = {setPage} />
        <EmployeesTable
          page = {page}
          setPage = {setPage}
          openForm={openForm}
          setSelectedEmployeeId={setSelectedEmployeeId}
        />
      </Stack>
    </Box>
  );
};

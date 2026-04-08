import { Paper } from "@mui/material";
import { EmployeeSearch } from "./EmployeeSearch";
import { AddEmployeeButton } from "./AddEmployeeButton";

export const EmployeeToolbar = ({ openForm, setPage }) => {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        display: "flex",
        justifyContent: "space-between",
        gap: 2,
        flexDirection: { xs: "column", md: "row" },
      }}
    >
      <EmployeeSearch setPage={setPage} />
      <AddEmployeeButton openForm={openForm} />
    </Paper>
  );
};

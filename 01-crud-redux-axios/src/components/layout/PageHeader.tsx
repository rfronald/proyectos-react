import { Paper, Typography } from "@mui/material";

export const PageHeader = () => {
  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h4" color="initial" sx={{ fontWeight: "bold" }}>
        Employee Management
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        Manage employee records with Redux toolkit
      </Typography>
    </Paper>
  );
};

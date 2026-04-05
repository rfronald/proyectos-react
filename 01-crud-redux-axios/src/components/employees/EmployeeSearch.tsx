import SearchIcon from "@mui/icons-material/Search";
import { Box, TextField, InputAdornment } from "@mui/material";

export const EmployeeSearch = () => {
  return (
    <Box
      component="form"
      autoComplete="off"
      sx={{ maxWidth: "100%", width: { xs: "100%", md: "70%", lg: "80%" } }}
    >
      <TextField
        autoFocus
        hiddenLabel
        fullWidth
        id="EmployeeSearch"
        size="small"
        placeholder="Search by name ,email, or position..."
        type="text"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            inputProps: { autoComplete: "off" },
          },
        }}
      />
    </Box>
  );
};

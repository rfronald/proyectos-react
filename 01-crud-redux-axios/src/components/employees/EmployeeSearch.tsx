import SearchIcon from "@mui/icons-material/Search";
import { Box, TextField, InputAdornment } from "@mui/material";
import { searchEmployees } from "../../features/employees/employeeSlice";
import { selectSearchTerm } from "../../features/employees/employeesSelectors";
import { useAppDispatch, useAppSelector } from "../../hooks/typesRedux";

export const EmployeeSearch = ({ setPage }) => {
  const inputSearch = useAppSelector(selectSearchTerm);
  const dispatch = useAppDispatch();

  const handleChange = (e) => {
    dispatch(searchEmployees(e.target.value));
    setPage(0);
  };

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
        size="small"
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
        id="EmployeeSearch"
        placeholder="Search by name ,email, or position..."
        name="EmployeeSearch"
        onChange={handleChange}
        value={inputSearch}
      />
    </Box>
  );
};

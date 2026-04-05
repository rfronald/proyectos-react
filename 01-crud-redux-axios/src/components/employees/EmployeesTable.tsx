import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  Box,
  CircularProgress,
  styled,
  TableFooter,
  Typography,
} from "@mui/material";
import { EmployeeRow } from "./EmployeeRow";
import {
  useAppDispatch,
  selectEmployees,
  selectLoading,
  selectError,
  useAppSelector,
} from "../../features/employees/employeesSelectors";
import { getEmployeesThunk } from "../../features/employees/employeesThunks";
import type { EmployeeId } from "../../features/employees/types";
import { useEffect } from "react";

type Props = {
  openForm: () => void;
  setSelectedEmployeeId: (id: EmployeeId | null) => void;
};

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.grey[50],
    color: theme.palette.common.black,
  },
  [`&.${tableCellClasses.footer}`]: {
    backgroundColor: theme.palette.grey[50],
    color: theme.palette.grey[700],
    py: 1,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

export const EmployeesTable = ({ openForm, setSelectedEmployeeId }: Props) => {
  const dispatch = useAppDispatch();
  const employees = useAppSelector(selectEmployees);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);

  useEffect(() => {
    dispatch(getEmployeesThunk());
  }, [dispatch]);

  return (
    <TableContainer component={Paper} elevation={3}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <StyledTableCell sx={{ fontWeight: "bold" }}>ID</StyledTableCell>
            <StyledTableCell sx={{ fontWeight: "bold" }} align="left">
              NAME
            </StyledTableCell>
            <StyledTableCell sx={{ fontWeight: "bold" }} align="left">
              EMAIL
            </StyledTableCell>
            <StyledTableCell sx={{ fontWeight: "bold" }} align="left">
              POSITION
            </StyledTableCell>
            <StyledTableCell sx={{ fontWeight: "bold" }} align="center">
              ACTIONS
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {error && (
            <TableRow>
              <TableCell colSpan={5} align="center">
                {error}
              </TableCell>
            </TableRow>
          )}
          {loading && (
            <TableRow>
              <TableCell colSpan={5}>
                <Box sx={{ textAlign: "center" }}>
                  <CircularProgress color="inherit" enableTrackSlot />
                  <Typography variant="body2" color="initial">
                    Loading...
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          )}
          {!loading &&
            !error &&
            employees.map((employee, index) => (
              <EmployeeRow
                key={employee.id}
                index={index}
                employee={employee}
                openForm={openForm}
                setSelectedEmployeeId={setSelectedEmployeeId}
              />
            ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={5} sx={{ py: 1 }}>
              Showing {employees.length} of {employees.length} records
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
};

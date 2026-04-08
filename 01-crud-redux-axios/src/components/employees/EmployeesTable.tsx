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
  TablePagination,
  Typography,
} from "@mui/material";
import { EmployeeRow } from "./EmployeeRow";
import {
  selectLoading,
  selectError,
  selectFilteredEmployees,
  selectPaginatedEmployees,
} from "../../features/employees/employeesSelectors";
import { useAppDispatch, useAppSelector } from "../../hooks/typesRedux";
import { getEmployeesThunk } from "../../features/employees/employeesThunks";
import type { EmployeeId } from "../../features/employees/types";
import { useEffect, useState } from "react";

type Props = {
  page: number;
  setPage: (page: number) => void;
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

export const EmployeesTable = ({
  page,
  setPage,
  openForm,
  setSelectedEmployeeId,
}: Props) => {
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);
  const filteredEmployees = useAppSelector(selectFilteredEmployees);
  const employees = useAppSelector((state) =>
    selectPaginatedEmployees(state, page, rowsPerPage),
  );

  useEffect(() => {
    dispatch(getEmployeesThunk());
  }, [dispatch]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(Number(e.target.value));
    setPage(0);
  };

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
            employees.map((employee) => (
              <EmployeeRow
                key={employee.id}
                employee={employee}
                openForm={openForm}
                setSelectedEmployeeId={setSelectedEmployeeId}
              />
            ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              // labelRowsPerPage="Filas por páginas:"
              colSpan={5}
              count={filteredEmployees.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
};

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import { CssBaseline, Container } from "@mui/material";
import { EmployeesPage } from "./pages/EmployeesPage";

function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth={false} disableGutters>
        <EmployeesPage />
      </Container>
    </>
  );
}

export default App;

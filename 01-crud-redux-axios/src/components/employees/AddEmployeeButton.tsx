import AddIcon from "@mui/icons-material/Add";
import { Button } from "@mui/material";

export const AddEmployeeButton = ({ openForm }: { openForm: () => void }) => {
  return (
    <Button
      variant="contained"
      color="primary"
      startIcon={<AddIcon />}
      onClick={(e) => {
        e.currentTarget.blur();
        openForm();
      }}
    >
      Add New Record
    </Button>
  );
};

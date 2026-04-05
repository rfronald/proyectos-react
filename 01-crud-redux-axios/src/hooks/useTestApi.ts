import { useEffect } from "react";
import {
  createEmployee,
  deleteEmployee,
  getEmployess,
  updateEmployee,
} from "../services/employeeApi";

const user = {
  id: 50,
  name: "Prueba",
  email: "prueba@gmail.com",
  position: "prueba",
};

const update = {
  id: 50,
  name: "Ana 222222",
  email: "ana@gmail.com",
  position: "Manager",
};

const id = 50;

export const useTestApi = () => {
  useEffect(() => {
    (async () => {
    //   const { data, error } = await getEmployess();
    //   const { data, error } = await createEmployee(user);
        const { data, error } = await updateEmployee(id, update);
    //   const { data, error } = await deleteEmployee(id);
      return console.log(data);
    })();
  }, []);
};

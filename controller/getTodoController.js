// controllers/getEmployees.js
import { EmployeeModel } from "../model/employeeSchema.js";

// Get All Employees
export const getTodoController = async (req, res) => {
  try {
    const employees = await EmployeeModel.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: "Error fetching employees", error });
  }
};

// Get Single Employee
export const getTodoControllerById = async (req, res) => {
  try {
    const employee = await EmployeeModel.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Not Found" });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: "Error fetching employee", error });
  }
};

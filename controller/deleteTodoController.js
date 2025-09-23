import { EmployeeModel } from "../model/employeeSchema.js";

export const deleteTodoController = async (req, res) => {
      try {
    const deleted = await EmployeeModel.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not Found" });
    res.json({ message: "Employee deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting employee", error });
  }
};
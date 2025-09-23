import { EmployeeModel } from "../model/employeeSchema.js";

export const updateTodoController = async (req, res) => {
      try {
        const updated = await EmployeeModel.findByIdAndUpdate(
          req.params.id,
          req.body,
          { new: true }
        );
        if (!updated) return res.status(404).json({ message: "Not Found" });
        res.json(updated);
      } catch (error) {
        res.status(500).json({ message: "Error updating employee", error });
      }
};
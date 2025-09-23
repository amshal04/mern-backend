import { EmployeeModel } from "../model/employeeSchema.js";

export const createTodoController = async (req, res) => {
    try {
        const { firstName, lastName, email, username } = req.body;

    // ✅ Validation check
    if (!firstName || !lastName || !email || !username) {
      return res.status(400).json({
        message: "Required fields are missing",
        status: false,
      });
    }

        const employee = await EmployeeModel.create(req.body);
        res.status(201).json({
      message: "Employee created successfully",
      status: true,
      data: employee,
        });
      } catch (error) {
        res.status(500).json({ message: "Error creating employee", error });
      }
};





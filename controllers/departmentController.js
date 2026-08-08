import Department from "../models/Department.js";

// Admin create department
export const createDepartment = async (req, res) => {
  try {
    const { departmentName, departmentDescription, departmentLeader } = req.body;

    const department = await Department.create({
      departmentName,
      departmentDescription,
      departmentLeader,
    });

    return res.status(201).json({
      message: "Department created successfully",
      department,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Department name already exists",
      });
    }
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get all departments
export const getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find().populate(
      "departmentLeader",
      "fullName email",
    );

    return res.status(200).json({
      message: "Departments retrieved successfully",
      departments,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get single department
export const getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id).populate(
      "departmentLeader",
      "fullName email",
    );

    if (!department) {
      return res.status(404).json({
        message: "Department not found",
      });
    }

    return res.status(200).json({
      message: "Department retrieved successfully",
      department,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin update department
export const updateDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!department) {
      return res.status(404).json({
        message: "Department not found",
      });
    }

    return res.status(200).json({
      message: "Department updated successfully",
      department,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Department name already exists",
      });
    }
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin delete department
export const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);

    if (!department) {
      return res.status(404).json({
        message: "Department not found",
      });
    }

    return res.status(200).json({
      message: "Department deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};
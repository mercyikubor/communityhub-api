import Announcement from "../models/Announcement.js";

// Admin creates an announcement
export const createAnnouncement = async (req, res) => {
  try {
    const { title, content, targetAudience, targetDepartments } = req.body;

    if (
      targetAudience === "Specific Departments" &&
      (!targetDepartments || targetDepartments.length === 0)
    ) {
      return res.status(400).json({
        message:
          "targetDepartments is required when targetAudience is 'Specific Departments'",
      });
    }

    const attachment = req.file?.path;

    const announcement = await Announcement.create({
      title,
      content,
      createdBy: req.user._id,
      targetAudience,
      targetDepartments,
      attachment,
    });

    return res.status(201).json({
      message: "Announcement created successfully",
      announcement,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get all announcements, optionally filtered by status or targetAudience
export const getAllAnnouncements = async (req, res) => {
  try {
    const { status, targetAudience } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (targetAudience) filter.targetAudience = targetAudience;

    const announcements = await Announcement.find(filter)
      .populate("createdBy", "fullName email")
      .populate("targetDepartments", "departmentName")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Announcements retrieved successfully",
      count: announcements.length,
      announcements,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get single announcement
export const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate("createdBy", "fullName email")
      .populate("targetDepartments", "departmentName");

    if (!announcement) {
      return res.status(404).json({
        message: "Announcement not found",
      });
    }

    return res.status(200).json({
      message: "Announcement retrieved successfully",
      announcement,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin updates an announcement
export const updateAnnouncement = async (req, res) => {
  try {
    const { targetAudience, targetDepartments } = req.body;

    if (
      targetAudience === "Specific Departments" &&
      (!targetDepartments || targetDepartments.length === 0)
    ) {
      return res.status(400).json({
        message:
          "targetDepartments is required when targetAudience is 'Specific Departments'",
      });
    }

    const updateData = { ...req.body };
    if (req.file) {
      updateData.attachment = req.file.path;
    }

    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true },
    )
      .populate("createdBy", "fullName email")
      .populate("targetDepartments", "departmentName");

    if (!announcement) {
      return res.status(404).json({
        message: "Announcement not found",
      });
    }

    return res.status(200).json({
      message: "Announcement updated successfully",
      announcement,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin deletes an announcement
export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndDelete(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        message: "Announcement not found",
      });
    }

    return res.status(200).json({
      message: "Announcement deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};
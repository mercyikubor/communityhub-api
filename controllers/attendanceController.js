import Attendance from "../models/Attendance.js";

// Admin/leader records attendance for a member at an event
export const createAttendance = async (req, res) => {
  try {
    const { memberId, eventId, checkInTime, attendanceStatus } = req.body;

    // Prevent marking the same member's attendance twice for the same event
    const existing = await Attendance.findOne({ memberId, eventId });

    if (existing) {
      return res.status(409).json({
        message: "Attendance already recorded for this member and event",
      });
    }

    const attendance = await Attendance.create({
      memberId,
      eventId,
      checkInTime,
      attendanceStatus,
      recordedBy: req.user._id,
    });

    return res.status(201).json({
      message: "Attendance recorded successfully",
      attendance,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get all attendance records, optionally filtered by event or member
export const getAllAttendance = async (req, res) => {
  try {
    const { eventId, memberId } = req.query;

    const filter = {};
    if (eventId) filter.eventId = eventId;
    if (memberId) filter.memberId = memberId;

    const attendanceRecords = await Attendance.find(filter)
      .populate("memberId", "fullName email")
      .populate("eventId", "eventName eventDate")
      .populate("recordedBy", "fullName");

    return res.status(200).json({
      message: "Attendance records retrieved successfully",
      count: attendanceRecords.length,
      attendanceRecords,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get single attendance record
export const getAttendanceById = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id)
      .populate("memberId", "fullName email")
      .populate("eventId", "eventName eventDate")
      .populate("recordedBy", "fullName");

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance record not found",
      });
    }

    return res.status(200).json({
      message: "Attendance record retrieved successfully",
      attendance,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin updates/corrects an attendance record
export const updateAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    )
      .populate("memberId", "fullName email")
      .populate("eventId", "eventName eventDate")
      .populate("recordedBy", "fullName");

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance record not found",
      });
    }

    return res.status(200).json({
      message: "Attendance record updated successfully",
      attendance,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin deletes an attendance record
export const deleteAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance record not found",
      });
    }

    return res.status(200).json({
      message: "Attendance record deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};
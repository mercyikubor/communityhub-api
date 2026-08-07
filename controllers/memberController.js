import Member from "../models/Member.js";

//get my profile
export const getMyProfile = async (req, res) => {
  try {
    const member = await Member.findOne({
      user: req.user._id,
    }).populate("user", "fullName email role");

    if (!member) {
      return res.status(404).json({
        message: "Member profile not found",
      });
    }
    return res.status(200).json({
      message: "Profile retrieved successfully",
      member,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Update my profile
export const updateMyProfile = async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    const profilePicture = req.file?.path;
    const member = await Member.findOneAndUpdate(
      { user: req.user._id },
      { phoneNumber, profilePicture },
      {
        new: true,
        runValidators: true,
      },
    ).populate("user", "fullName email role");
    if (!member) {
      return res.status(404).json({
        message: "Member not found",
      });
    }
    res.status(200).json({
      message: "Member updated successfully",
      member,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin can get all members
export const getAllMembersByAdmin = async (req, res) => {
  try {
    const members = await Member.find().populate("user", "fullName email role");

    res.status(200).json({
      message: "Members viewed successfully by Admin",
      members,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin can get one member by ID
export const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id).populate(
      "user",
      "fullName email role",
    );

    if (!member) {
      return res.status(404).json({
        message: "Member not found",
      });
    }
    res.status(200).json({
      message: "Admin successfully viewed a member.",
      member,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin can update member
export const updateMemberByAdmin = async (req, res) => {
  try {
    const { department, status } = req.body;
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { department, status },
      {
        new: true,
        runValidators: true,
      },
    ).populate("user", "fullName email role");
    if (!member) {
      return res.status(404).json({
        message: "Member not found",
      });
    }
    res.status(200).json({
      message: "Member updated successfully by Admin",
      member,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// Admin can delete member
export const deleteMemberByAdmin = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) {
      return res.status(404).json({
        message: "Member not found",
      });
    }

    res.status(200).json({
      message: "Member deleted successfully by Admin",
      member,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

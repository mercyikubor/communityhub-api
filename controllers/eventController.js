import Event from "../models/Event.js";

// Admin create event
export const createEvent = async (req, res) => {
  try {
    const { eventName, eventDescription, eventDate, eventTime, eventLocation } =
      req.body;

    const eventFlyer = req.file?.path;

    const event = await Event.create({
      eventName,
      eventDescription,
      eventDate,
      eventTime,
      eventLocation,
      eventFlyer,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      message: "Event created successfully",
      event,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get all events
export const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().populate("createdBy", "fullName email");

    return res.status(200).json({
      message: "Events retrieved successfully",
      events,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get single event
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate(
      "createdBy",
      "fullName email",
    );

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }
    return res.status(200).json({
      message: "Event retrieved successfully",
      event,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin update event
export const updateEvent = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.eventFlyer = req.file.path;
    }
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }
    return res.status(200).json({
      message: "Event updated successfully",
      event,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Admin delete event
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }
    return res.status(200).json({
      message: "Event deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

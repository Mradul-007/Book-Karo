
const Event = require('../models/Event.js');

// Get all events
const getEvents = async (req, res) => {
    try {
        const events = await Event.find();
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get single event
const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }
        res.status(200).json(event);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Create event
const createEvent = async (req, res) => {
    try {
        const eventData = { ...req.body };

        if (eventData.location && !eventData.venue) {
            eventData.venue = eventData.location;
        }
        if (eventData.ticketPrice !== undefined && eventData.price === undefined) {
            eventData.price = eventData.ticketPrice;
        }
        if (eventData.price !== undefined && eventData.ticketPrice === undefined) {
            eventData.ticketPrice = eventData.price;
        }
        if (!eventData.time) {
            eventData.time = 'TBD';
        }
        if (!eventData.city) {
            eventData.city = eventData.location || 'Indore';
        }
        if (eventData.totalSeats !== undefined) {
            eventData.availableSeats = eventData.totalSeats;
        }

        const event = await Event.create(eventData);
        res.status(201).json(event);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Update event
const updateEvent = async (req, res) => {
    try {
        const eventData = { ...req.body };

        if (eventData.location && !eventData.venue) {
            eventData.venue = eventData.location;
        }
        if (eventData.ticketPrice !== undefined) {
            eventData.price = eventData.ticketPrice;
        }
        if (eventData.price !== undefined && eventData.ticketPrice === undefined) {
            eventData.ticketPrice = eventData.price;
        }
        if (eventData.location && !eventData.venue) {
            eventData.venue = eventData.location;
        }
        if (eventData.totalSeats !== undefined) {
            eventData.availableSeats = eventData.totalSeats;
        }

        const event = await Event.findByIdAndUpdate(req.params.id, eventData, {
            new: true,
            runValidators: true
        });

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }
        res.status(200).json(event);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete event
const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }
        res.status(200).json({
            message: "Event deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getEvents, getEventById, createEvent, updateEvent, deleteEvent };

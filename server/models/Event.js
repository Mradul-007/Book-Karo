const mongoose = require('mongoose');


const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    time: {
        type: String,
        required: false,
        default: 'TBD'
    },
    venue: {
        type: String,
        required: false,
        default: ''
    },
    location: {
        type: String,
        required: false
    },
    city: {
        type: String,
        required: false
    },
    price: {
        type: Number,
        required: false,
        default: 0
    },
    ticketPrice: {
        type: Number,
        required: false,
        default: function () { return this.price || 0; }
    },
    totalSeats: {
        type: Number,
        required: true
    },
    availableSeats: {
        type: Number,
        required: false,
        default: function () { return this.totalSeats || 0; }
    },
    image: {
        type: String,
        required: true
    }
}, { timestamps: true });



module.exports = mongoose.model('Event', eventSchema);

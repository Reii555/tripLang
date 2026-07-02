const mongoose = require('mongoose');

const victimSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 0,
        max: 150
    },
    birthday: {
        type: Date,
        required: true
    },
    food: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

const Victim = mongoose.model('Victim', victimSchema);
module.exports = Victim;
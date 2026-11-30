let mongoose = require('mongoose');
let User = mongoose.Schema({
    provider: {
        type: String,
        enum: ['google', 'github'],
        required: true
    },
    providerId: {
        type: String,
        required: true
    },
    displayName: {
        type: String,
        trim: true,
        required: true
    }
});
User.index({ provider: 1, providerId: 1 }, { unique: true });
module.exports.User = mongoose.model('User', User);
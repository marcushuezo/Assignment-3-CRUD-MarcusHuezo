let mongoose = require('mongoose');

// workout variables 
let workoutModel = mongoose.Schema({
    exerciseName: String,
    date: String,
    sets: Number,
    reps: Number,
    weight: Number
},
{
    collection: 'workouts'
});
// export the Workout model
module.exports = mongoose.model('Workout', workoutModel);
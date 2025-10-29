const mongoose = require('mongoose');
const connectDb = mongoose.connect("mongodb://localhost:27017/test_p").then((result) => {
    console.log("Connected..");
}).catch((err) => {
    console.log(err);
});

module.exports = connectDb;
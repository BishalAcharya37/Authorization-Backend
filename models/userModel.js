const mongoose = require ("mongoose");

const userSchema= mongoose.Schema({
    username: {
        type:String,
        required:[true,"Please add the user name"],

    },
    email: {
        type: String,
        required: [true, "Please add rthe email with correct form"],
        unique: [true, "Email address already exist"],

    },
    password:{
        type: String,
        required: [true, "Please create a strong password"],

    },

},
{
    timestamp:true,
});


module.exports= mongoose.model("User", userSchema);
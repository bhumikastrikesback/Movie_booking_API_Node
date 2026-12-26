const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email'],
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minLength: 6
    },
    userRole: {
        type: String,
        required: true,
        enum: {
            values: ["CUSTOMER", "CLIENT", "ADMIN"],
            message: "Invalid role for user"
        },
        default: "CUSTOMER"
    },
    userStatus: {
        type: String,
        required: true,
        enum: {
            values: ["APPROVED", "PENDING", "REJECTED"],
            message: "Invalid status for user"
        },
        default: "APPROVED"
    }
    
}, {timestamps: true});


userSchema.pre('save', async function() {
    // a trigger to encrypt plain password before saving
    if (!this.isModified('password')) return;
    const hash = await bcrypt.hash(this.password, 10);
    this.password = hash;
});
/*
plainpassword ==> input password given by the user in signin request

--> returns boolean whether passwords are same or not 
*/
userSchema.methods.isValidPassword = async function (plainPassword) {
    const currUser = this;
    const compare = await bcrypt.compare(plainPassword, currUser.password);
    return compare;
};


const User = mongoose.model("User", userSchema);
module.exports = User;

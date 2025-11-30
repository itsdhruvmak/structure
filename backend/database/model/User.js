import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const userSchema = new mongoose.Schema({
    loginType: { type: String, required: true, enum: ["N", "G"], default: "N" },
    socialId: { type: String, sparse: true, index: true },
    userName: { type: String },
    email: {
        type: String,
        required: function () {
            return this.loginType === "N"
        },
        sparse: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter valid email']
    },
    phone: { type: String, trim: true, maxlength: 12 },
    password: { type: String },
    photo: { type: String }
}, { timestamps: true })

userSchema.pre("save", async function (next) {
    try {
        if (this.loginType === "N") {
            if (this.isModified('password')) {
                this.password = await bcrypt.hash(this.password, 10)
            }
        } else {
            this.userName = null;
            this.password = null;
            this.email = null
        }
    } catch (error) {
        next(error)
    }
})

const User = mongoose.model("User", userSchema)

export default User
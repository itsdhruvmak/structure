import mongoose from "mongoose"

const exSchema = new mongoose.Schema({
    author: { type: mongoose.Schema.Types.ObjectId, ref: User }
})

const Ex = mongoose.model("Ex", exSchema)

export default Ex;
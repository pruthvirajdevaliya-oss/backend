import mongoose, {model, Schema} from "mongoose"
const likeshema = new Schema({
    video:{
        type: Schema.Types.ObjectId,
        ref : "Video",
        required :true
    },
    likebyuser :{
        type :Schema.Types.ObjectId,
        ref : "User",
        required :true
    }
},{timestamps:true})
likeshema.index({video: 1, likebyuser :1}, {unique : true})
export const Like = mongoose.model("Like",likeshema)

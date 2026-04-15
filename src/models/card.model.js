import mongoose, {Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";


const cardSchema = new Schema(
    {
        title:{
            type: String, 
            required: true
        },
        description:{
            type: String, 
            required: true
        },
        isPublished:{
            type: Boolean,
            default: true
        },
        column:{
            type: String,
            required:true
        },
        dueDate: Date,
        owner:{
            type: Schema.Types.ObjectId,
            ref: "User"
        }
    },{timestamps:true}
    )

    cardSchema.plugin(mongooseAggregatePaginate)

    export const Card = mongoose.model("Card", cardSchema)
import mongoose, { isValidObjectId } from "mongoose"
import {User} from "../models/user.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import { Board } from "../models/board.model.js"


const createboard = asyncHandler(async (req, res) => {
    const userId = await req.user._id

    const {name,workSpaceId} = req.body
        console.log(name,workSpaceId)
    if (!name || !workSpaceId) throw new ApiError(400,"name is missing");

    const response = await Board.create(
        {
            workspaceId: workSpaceId,
            title: name ,
            createdBy: userId
        }
    )
        if (!response) throw new ApiError(500, "Something wen wrong")


    const findBoard = await Board.findById(response?._id).populate('column')



    return res.status(200).json(
        new ApiResponse(
            200,
            findBoard,
            "board created succesfully"
        )
    )
})

const getboard = asyncHandler(async (req, res) => {
    const {workSpaceId} = req.params

    // const objectId = new mongoose.Types.ObjectId(workSpaceId);
    if (!workSpaceId) throw new ApiError(400,"User not available");
    const getallboard = await Board.find({
        workspaceId:new mongoose.Types.ObjectId(workSpaceId)
    });

    return res.status(200).json(
        new ApiResponse(
            200,
            getallboard,
            "Board retrieved succesfully"
        )
    )

})

// const updateTweet = asyncHandler(async (req, res) => {
//     //TODO: update tweet
//     const userId = req.user._id
//     const {tweetId} = req.params
//     const {content} = req.body

//     if (!tweetId || !content) throw new ApiError(400, "Tweet id or Content not received");

//     const tweetOwner = await Tweet.findById(tweetId)

//     if (!tweetOwner.owner === userId) throw new ApiError(400, "User not authorize to edit");

//     const response = await Tweet.findByIdAndUpdate(tweetId,
//         {
//             $set:{
//                 content: content
//             }
//         }
//     )

//     res.status(200).json(
//         new ApiResponse(
//             200,
//             response,
//             "Tweet succesfully changed"  
//         )
//     )

// })

// const deleteTweet = asyncHandler(async (req, res) => {
//     //TODO: delete tweet
//     const userId = req.user._id
//     const {tweetId} = req.params


//     if(!tweetId) throw new ApiError(400,"Tweet id not received")


//     const tweetOwner = await Tweet.findById(tweetId)

//     if (!tweetOwner.owner === userId) throw new ApiError(400, "User not authorize to edit");

//     const response = await Tweet.findByIdAndDelete(tweetId)

//     return res.status(200).json(
//         new ApiResponse(
//             200,
//             response,
//             "Tweet deleted succesfully"
//         )
//     )
// })



export {
    createboard,
    getboard
}
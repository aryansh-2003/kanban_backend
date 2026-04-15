import mongoose, { isValidObjectId } from "mongoose"
import {User} from "../models/user.model.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import { Column } from "../models/column.model.js"
import { Board } from "../models/board.model.js"



const createcolumn = asyncHandler(async (req, res) => {
    const userId = await req.user._id

    const {name,boardId} = req.body

    console.log(name,boardId)
    if (!name || !boardId) throw new ApiError(400,"name is missing");

    const response = await Column.create(
        {
            boardId: boardId,
            title: name ,
        }
    )
    const objectId = new mongoose.Types.ObjectId(response?._id)
        const updatedBoard = await Board.findByIdAndUpdate(
        boardId,
        {
            $addToSet: {column:objectId}
        },
        { 
            new: true 
        }
        ).populate('column')
        if (!response || !updatedBoard) throw new ApiError(500, "Something wen wrong")


    return res.status(200).json(
        new ApiResponse(
            200,
            updatedBoard,
            "column created succesfully"
        )
    )
})

const getcolumn = asyncHandler(async (req, res) => {

    const {boardId} = req.params
    const objectId = new mongoose.Types.ObjectId(boardId);


    if (!boardId) throw new ApiError(400,"User not available");
    const getAllcolumn = await Column.find({
        boardId: objectId
    }).populate('cards')

    return res.status(200).json(
        new ApiResponse(
            200,
            getAllcolumn,
            "Board retrieved succesfully"
        )
    )

})



export {
    createcolumn,
    getcolumn
}
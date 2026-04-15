import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {Card} from '../models/card.model.js'
import { ApiResponse } from "../utils/ApiResponse.js";
import {User} from '../models/user.model.js'
import { deleteFromCloudinary, uploadOnCloud } from "../utils/cloudinary.js";
import { Column } from "../models/column.model.js";
import mongoose from "mongoose";




const getAllCards = asyncHandler(async(req,res)=>{
    const {page = 1, limit = 10, query,sortBy,sortType,userId} = req.query;
    

    const allCards = await Card.find()

    return res.status(200).json(
        new ApiResponse(
            200,
            allCards,
            "Found Videos Succesfully"
        )
    )

})


const createCard = asyncHandler(async (req, res) => {
    const {title, description,columnId} = req.body

    if(!title || !description || !columnId) throw new ApiError (400,"Title or description is empty!!")

    const userId = req.user._id;

    if(!userId) throw new ApiError(400, "User is not logged in")


    const uploadCard = await Card.create({
        title:title,
        description:description,
        column:columnId,
        owner:userId
    })


    
    if(!uploadCard) throw new ApiError(500,"Uploading video to cloudinary Failed")
        const objectId = new mongoose.Types.ObjectId( uploadCard?._id)
        const updtaeColumn =  await Column.findByIdAndUpdate(
        columnId,
        {
            $addToSet: {cards:objectId}
        },
        { 
            new: true 
        }
        )
        
    return res.status(200).json(new ApiResponse(200,
        uploadCard,
        "Card Uploaded Succesfully"
    ))
    
})


const updateCard = asyncHandler(async (req, res) => {
    const {cardId,columnId,source} = req.body

    if(!cardId || !columnId || !source) throw new ApiError (400,"Title or description is empty!!")

    const userId = req.user._id;

    if(!userId) throw new ApiError(400, "User is not logged in")

    const objectId = new mongoose.Types.ObjectId( cardId)


    const uploadCard = await Card.findByIdAndUpdate(objectId,{
        column:columnId,
    })


    
    if(!uploadCard) throw new ApiError(500,"Uploading Failed")

        const updtaeColumn =  await Column.findByIdAndUpdate(
        columnId,
        {
            $addToSet: {cards:objectId}
        },
        { 
            new: true 
        }
        )

       const updtaeColumn2 =  await Column.findByIdAndUpdate(
        source,
        {
            $pull: {cards:objectId}
        },
        { 
            new: true 
        }
        )
    if(!updtaeColumn || !updtaeColumn2) throw new ApiError(500,"Uploading Failed")

        
    return res.status(200).json(new ApiResponse(200,
        uploadCard,
        "Card Uploaded Succesfully"
    ))
    
})




export {
    getAllCards,
    createCard,
    updateCard
}
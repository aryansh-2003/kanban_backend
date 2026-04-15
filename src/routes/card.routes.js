import { Router } from "express";
import { getAllCards,createCard, updateCard } from "../controllers/card.controller.js";
import {verifyJWT} from '../middlewares/auth.middleware.js'



const router = Router()

router.route('/create-card').post(verifyJWT,createCard)
router.route('/getCards').get(verifyJWT,getAllCards)
router.route('/updateCard').post(verifyJWT,updateCard)



export default router
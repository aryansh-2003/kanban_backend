import { Router } from "express";
import {verifyJWT} from '../middlewares/auth.middleware.js'
import { createboard, getboard } from "../controllers/board.controller.js";


const router = Router();
router.use(verifyJWT);


router.route('/create-board').post(verifyJWT,createboard)
router.route('/get-boards/:workSpaceId').get(verifyJWT,getboard)






export default router
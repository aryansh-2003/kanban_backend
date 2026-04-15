import { Router } from "express";
import {verifyJWT} from '../middlewares/auth.middleware.js'
import { createcolumn, getcolumn } from "../controllers/column.controller.js";


const router = Router();
router.use(verifyJWT);


router.route('/create-column').post(verifyJWT,createcolumn)
router.route('/get-columns/:boardId').get(verifyJWT,getcolumn)


export default router
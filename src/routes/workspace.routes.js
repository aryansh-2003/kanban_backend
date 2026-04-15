import { Router } from "express";
import {verifyJWT} from '../middlewares/auth.middleware.js'
import { createWorkspace, getworkspaces } from "../controllers/workspace.controller.js";


const router = Router();
router.use(verifyJWT);


router.route('/create-workspace').post(verifyJWT,createWorkspace)
router.route('/get-workspaces').get(verifyJWT,getworkspaces)






export default router
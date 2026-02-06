import { Router  } from "express";
import { userUpdate , userDelete, userData } from "./user.services.js";
import {authMiddleware} from "../../common/index.js"
const router = Router();



router.patch("/update", authMiddleware , async (req, res, next)=>{
    const result = await userUpdate({inputs: req.body , userId: req.userId});
    return res.status(200).json({message:"user updated successfully" ,  result})
})

router.delete("/delete", authMiddleware , async (req, res, next)=>{
    const result = await userDelete({userId: req.userId});
    return res.status(200).json({message:"user deleted successfully" ,  result})
})

router.get("/userData", authMiddleware , async (req, res, next)=>{
    const result = await userData({userId: req.userId});
    return res.status(200).json({message:"user data retrieved successfully" ,  result})
})



export default router
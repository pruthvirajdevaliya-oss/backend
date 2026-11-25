import {User} from "../models/user.models.js"
import {regiteruser} from '../controler/user.controler.js'
import {apierr} from '../utils/apierr.js'
import { asynchendler } from "../utils/asynchendler.js"
import jwt from "jsonwebtoken"
export const veryfaccess = asynchendler(async(req,res,next)=>{
   const accesstoken = req.cookies?.accesstoken||
   req.header("authorization")?.replace("Bearer ","")

    if(!accesstoken||accesstoken === undefined){
        console.log("cant resive accesstoken")
    throw new apierr(401,"unauthorized request")
    }
const verify = jwt.verify(accesstoken,process.env.ACCSEEC_TOKEN)
if(!verify){
    throw new apierr(401,"unauthorized")
}
// console.log(verify)
const user = await User.findById(verify._id)
// .select("-password -refreshtokens")
// console.log(user)
if (!user){
    throw new apierr(404,"user not found")
}
req.user = user
next()


})
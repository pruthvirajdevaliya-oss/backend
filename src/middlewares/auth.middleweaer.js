import {User} from "../models/user.models.js"
import {regiteruser} from '../controler/user.controler.js'
import {apierr} from '../utils/apierr.js'
import { asynchendler } from "../utils/asynchendler.js"
import jwt from "jsonwebtoken"
import { apiresponse } from "../utils/apiresponse.js"
 const veryfaccess = asynchendler(async(req,res,next)=>{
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
const veryfiyrefresh = async (req,res,next)=>{
    try{
        const refreshtoken = req.cookie?.refershtoken 
        || req.header("authorization")?.replace("Bearer ","")
        if(!refreshtoken){
            throw new apierr(402,"unauthorized request refreshtoken is not avalable")
        }
        const isverify = jwt.verify(refreshtoken,process.env.REFRESH_TOKEN)
        if(!isverify){
            console.log(isverify)
            throw new apierr(402,"unauthorized request")

        }
    
        next()
    }
    catch(err){
        throw new apierr(400,"unuthorized request")
    }
}
export {veryfaccess,veryfiyrefresh}
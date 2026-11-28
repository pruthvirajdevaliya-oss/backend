import{asynchendler} from '../utils/asynchendler.js'
import {apierr} from '../utils/apierr.js'
import {errhendelr} from '../utils/errhendler.js'
import {User} from '../models/user.models.js'
import {Video} from '../models/video.model.js'
import {Like} from '../models/like.model.js'
import {uploadImage,uploadvideo,videodelete,imagedelete} from '../utils/upload.js'
import { apiresponse } from '../utils/apiresponse.js'

const videoupload = asynchendler(async (req,res)=>{


    const {titale,description} = req.body
    const videolocal = req.files?.video[0]?.path
    // console.log(req.body)
    const thumbnaillocal = req.files?.thumbnail[0]?.path
    if(!videolocal){
        throw new apierr(400,"video cant resive")
    }
    if(!thumbnaillocal){
        throw new apierr(400,"thumbnail is missing")
    }
    const video = await uploadvideo(videolocal)
    const thumbnail = await uploadImage(thumbnaillocal)
    if(!(video )){
        throw new apierr(500,"err in video upload")
    }
    if(!thumbnail){
        throw new apierr(500,"err in thumbnail upload")

    }
    if((titale.trim()).lenght == 0 ){
        throw new apierr(401,"tital must be requird")
    }
    const userid = req.user?._id
    if (!userid){
        throw new apierr(500,"cant find user id")
    }
    console.log(`video url is : ${ video?.url} and type ${typeof video?.url} thumbnail : ${thumbnail?.secure_url}`)
    await Video.create({
        videofile :video?.url,
        videopublicid : video?.publicId,
        thumbnail :thumbnail?.url,
        thumbnailpublicid :thumbnail?.publicId,
        titale,
        description,
        owner:userid
    })
   return res.status(200).json(new apiresponse(200,"video uploaded sucssefully"))

})
const like = asynchendler(async(req,res)=>{
    const{videoid}=req.params
    if(!videoid){
        throw new apierr(403,'videoid id missing')
    }
    const userid = req.user?._id
    if(!userid){
        throw new apierr(400,"unauthorised request")
    }
    const alredylike = await Like.findOne({
        
            video:videoid,likebyuser:userid
        
    })
    if(alredylike){
        await Like.findOneAndDelete({_id:alredylike._id})
    return res.status(200).json(new apiresponse(200,"unlike is register"))}

    
    else{
  const like =  await Like.create({
        video:videoid,
        likebyuser:userid
    })
    if(!like){
        throw new apierr(500,"like is not register yet ")
    }
    return res.status(200).json(new apiresponse(200,"like is register"))}
})
const likecount = asynchendler(async(req,res)=>{
    const {videoid}=req.params.videoid
    if(!videoid){
        throw new apierr(400,"video id is missing")
    }
    const count = await Video.aggregate({
        $match:{
            _id:videoid
        },
        $lookup:{
            from:"likes",
            localFieid:"_id",
            foreingField:"video",
            as:"likes"
        },
        $addfield:{
            likes:{
                $size:"likes"
            },
            islike:{
                $cond:{
                    if:{$in:[req.user?._id,"$likes.likebyid"]},
                    then:true,
                    else:false
                }
            },

        }
    })
    if(!count){
        throw new apierr(500,"count fail")
    }
    return res.status(200).json(new apiresponse(200,"like count sucssecfully",count[0]))
})
const pagination = asynchendler(async(req,res)=>{
    const page = parseInt(req.query.page || 1)

    const limit = parseInt(req.query.limit || 10)
    
    if(!(page && limit)){
        throw new apierr(500,"can't resive page or limit")
    }
    console.log(page,limit)
    const video = await Video.find().skip((page - 1)*limit).limit(limit)
    const total =  await Video.countDocuments()

    return res.json(new apiresponse(200,video[0]),{
        page,totalpage:Math.ceil(total/limit)
    })
})
const changeinvideo = asynchendler(async(req,res)=>{
    const videoinfo = Video.findOne({owner : req.user?._id})
    if(!videoinfo){
        throw new errhendelr(400,"unauthorized video acess ")
    }
    const {titale,description} = req.body
    if(titale && !(titale.trim === "")){
        
        videoinfo.titale = titale
    }
    if(description && !(description.trim === "" )){
        videoinfo.description = description
    }
    const videolocal = req.files?.video[0]?.path

    const thumbmaillocal = req.files?.thumbnail[0]?.path
    if(videolocal){
    console.log(req.files)
        
    
    const newvideourl = await uploadvideo(videolocal);
     if(!newvideourl){
        throw new apierr(500,"new video upload fail")
     }
     await videodelete(videoinfo.videopublicid)
    
    videoinfo.videofile = videourl?.secure_url 
    videoinfo.videopublicid = videourl?.publicId
}
  
    if(thumbmaillocal){
        const newthumbnail = await uploadImage(thumbmaillocal)
        if(!newthumbnail){
            throw new apierr(500,"new thumbnail upload fail")
        }
        await imagedelete(videoinfo.thumbnail)
        videoinfo.thumbnail = newthumbnail?.url
        videoinfo.thumbnailpublicid = newthumbnail?.publicId

        

    }

    await videoinfo.save({ValidateBeforeSave:false})
    res.status(200).json(new apiresponse(200,"video update successfully"))

})

export {videoupload,like,likecount,pagination,changeinvideo}
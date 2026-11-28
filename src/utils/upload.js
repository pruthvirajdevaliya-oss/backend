import {v2 as cloudinery} from 'cloudinary';
import fs from 'fs';
import { asynchendler } from './asynchendler.js';
import { apierr } from './apierr.js';
import { apiresponse } from './apiresponse.js';

cloudinery.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET
});
const uploadImage = async (file) => {
    try {
        console.log(file)
        console.log(typeof file)
         

    const result = await cloudinery.uploader.upload(file,{resource_type:"auto"});
    // console.log(result);
    console.log(result.secure_url);
    if(!result)
{
    throw new apierr(500,"uploading fail")
}    if(fs.existsSync(file)){
    fs.unlinkSync(file);}
    console.log(result)
    return { 
        url :result.secure_url || result.url ,
        publicId : result.public_id
    }


    }
    catch (error) {
        fs.unlinkSync(file);
        // console.log(error);
        // throw new Error("Image upload failed");
    }

}
const uploadvideo = async(file)=>{
   try { if(!file){
        throw new apierr(400,"file is required")
    }
    const uploadLargeToCloudinary = (filePath, options) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinery.uploader.upload_large(
      filePath,
      options,
      (error, complet) => {
        if (error) return reject(error);
        if (complet) return resolve(complet);
        return reject(new err("emty result exicute"))
      }
    );

    stream.on("error", (err) => reject(err));
  });
};
    // console.log("file is avalabale")
    const result = await uploadLargeToCloudinary (file,{resource_type:"video",
        folder : "streaming-videos",
        chunk_size:10*1024*1024,
        eager_async : true,
    });
    // console.log(result)

    if(!result){
        throw new apierr(500,"video uploade fail")
    }
    // console.log("file uploaded")

    if(fs.existsSync(file)){
     fs.unlinkSync(file)}

    return {
        url: result.secure_url || result.url , 
      publicId: result.public_id,
      duration: result.duration,
    };
    
   }
   catch(err){
if(fs.existsSync(file)){
     fs.unlinkSync(file)}
    console.log(err)
//  throw new apierr(500, "video uploadetion fail",{err})
   }
}
const videodelete = async (file)=>{
    try{
        const delet = await cloudinery.uploader.destroy(file,{
            resource_type : "video",
            invalidate : true,
        })
        console.log(delet)
        if(delet.result === "ok"){
            return delet
        }
        else{
            throw new apierr(500,"err in video delete function")
        }
    }
    catch(err){

 throw new apierr(500, "video delete function  fail",{err})
   }
}
const imagedelete = async(file)=>{
    try{
        const delet = await cloudinery.uploader.destroy(file,{
            resource_type : "image",
            invalidate : true,
        })
        console.log(delet)
        if(delet.result === "ok"){
            return delet
        }
        else{
            throw new apierr(500,"err in image delete function")
        }
    }
    catch(err){

 throw new apierr(500, "image delete function  fail",{err})
   }
}
export {uploadImage,uploadvideo,videodelete,imagedelete}

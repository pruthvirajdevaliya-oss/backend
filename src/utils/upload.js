import {v2 as cloudinery} from 'cloudinary';
import fs from 'fs';
import { asynchendler } from './asynchendler';
import { apierr } from './apierr';
import { apiresponse } from './apiresponse';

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
    if(fs.existsSync(file)){
    fs.unlinkSync(file);}
    return result.secure_url;


    }
    catch (error) {
        fs.unlinkSync(file);
        console.log(error);
        throw new Error("Image upload failed");
    }

}
const uploadvideo = asynchendler(async(file)=>{
    if(!file){
        throw new apierr(400,"file is required")
    }
    const result = await cloudinery.uploader.upload_large(file,{resource_type:"video",
        folder : "streaming-videos",
        chunk_size:1*1024*1024,
        eager_async : true,
    });
    if(!result){
        throw new apierr(500,"video uploade fail")
    }
    await fs.unlinkSync(file)
    return res.json(new apiresponse(200,"video upload successfully",{
        duration : result.duration
    })
    
    )

})
export {uploadImage,uploadvideo}

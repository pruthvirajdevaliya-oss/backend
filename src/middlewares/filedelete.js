import fs from "fs";
export const removefile = (file)=>{
    if(!file){
        return;
    }
    const filearry = Array.isArray(file) ? file :Object.values(file).flat();
    filearry.forEach((file)=>{
        if(file?.path && fs.existsSync(file.path)){
            fs.unlinkSync(file.path);
        }
    })
}

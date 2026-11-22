import multer from  "multer";
import path from "path";
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // cb(null, path.resolve("./src/public/temp"));
        cb(null, "./public/temp");

    },
    filename : function (req, file, cb) {
        cb(null,file.originalname)

        
    }
});

export const upload = multer({storage,limits:{
  fileSize : 3*1024*1024*1024,
},});
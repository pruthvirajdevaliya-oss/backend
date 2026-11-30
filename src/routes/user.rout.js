import {regiteruser,loginuser,logoutuser,refreshaccesstoken
    ,chengepassword,chengecoverima,getuserinfo
    ,chengeavatar,chenalinfo,subscribe} from '../controler/user.controler.js'
    import {videoupload,like,likecount,pagination,changeinvideo} from '../controler/video.controler.js'

import {upload} from '../middlewares/multer.js'
import {veryfaccess,veryfiyrefresh} from '../middlewares/auth.middleweaer.js'
import {Router} from 'express'



const router =Router()
router.route('/register').post(
    upload.fields([
        {
            name:'avatar',maxCount:1
        },{
            name:'coverImage',maxCount:1
        }
    ]),
    regiteruser)
router.route('/login').post(upload.none(),loginuser) 
router.route('/logout').post(veryfaccess,logoutuser)   
router.route('/chengepassword').post(veryfaccess,upload.none(),chengepassword)
router.route('/getuserinfo').get(veryfaccess,getuserinfo)
router.route('/chengeavatar').post(veryfaccess,upload.fields([
    {name:'avatar',maxCount:1}
]),chengeavatar)
router.route('/chengecoverimag').post(veryfaccess,upload.fields([
    {name : 'coverImage', maxCount:1}
]),chengecoverima)
router.route('/chenalinfo/:username').get(veryfaccess,chenalinfo)
router.route('/videoupload').post(veryfaccess,upload.fields([
    {name:'video', maxCount:1},
    {name:'thumbnail',maxCount:1}
]),videoupload)
router.route('/subscribe/:chanal').post(veryfaccess,subscribe)
router.route('/like/:videoid').post(veryfaccess,like)
router.route('/likecount/:videoid').post(veryfaccess,likecount)
router.route('/pagination').get(pagination)
router.route('/changeinvideo').put(veryfaccess,upload.fields([
    {name :"video", maxCount:1}
]),changeinvideo)
router.route('/refershaccesstoken').put(veryfiyrefresh,refreshaccesstoken)

export default router
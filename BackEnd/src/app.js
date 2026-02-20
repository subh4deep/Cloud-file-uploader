const express = require('express');
const multer = require('multer');
const uploadFile = require('./services/storage.service')
const postModel = require('./models/post.model')
const cors = require('cors');





const app = express();
app.use(cors())
app.use(express.json());//ye raw format pr ni hai so yeh middleware use ni hoga to use karenge multer middleware



//multer - isse express file ko read kr sakta hai..
const upload = multer({storage:multer.memoryStorage()})

app.post('/create-post',upload.single("image"),async(req,res)=>{
    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile(req.file.buffer);

    const post = await postModel.create({
        image:result.url,
        caption:req.body.caption
    })

    return res.status(201).json({
        message:"post created successfully..",
        post
    })

})




app.get('/posts',async (req,res)=>{
    const post = await postModel.find()
    return res.status(200).json({
        message:"post fetched successfully",
        post
    })
})


module.exports = app;
const exprees = require('express');

const app = exprees();

app.use(exprees.json());

const {connectDb , getDb} = require('./db');

const {MongoClient, ObjectId, Timestamp} = require('mongodb');

let db;
//db connection
connectDb((err) => {
   if(!err){
        app.listen(3000 , ()=> {
         console.log("the server is running");
     })
     db = getDb();
   }
});



//get all posts
app.get('/posts' , (req , res) => {
    
    let blogPosts = []
     
    db.collection('posts')
    .find()
    .forEach(post=>{
       blogPosts.push(post)
    } ) 
    .then(() => {
      if(blogPosts.length == 0){
        return res.status(204).json({msg: "No content"})
     }

     res.status(200).json(blogPosts) 

    }).catch((err) => {
        res.status(500).json({error: err})
    })

   

});

//get a single post by id
app.get('/posts/:id' , (req , res)=> {

    const ID = req.params.id;


   db.collection('posts')
   .findOne({id: ID})
   .then((requiredPost) => {
     res.status(200).json(requiredPost)
   }).catch(err => {
     res.status(500).json({error: err})
   })

})

//get books that have a term to search
//get a single post by id
app.get('/posts' , (req , res)=> {

    const term = req.query.term || ""


   db.collection('posts')
   .findOne({tags: term})
   .then((requiredPost) => {
     res.status(200).json(requiredPost)
   }).catch(err => {
     res.status(500).json({error: err})
   })

})

//create blogpost
app.post('/posts' , async (req , res)=> {
    lenOFPosts = await db.collection('posts').find().count();

    const date = new Date()

   const newBlogPost = {
     id: `${lenOFPosts + 1}` , 
     title: `Blog ${lenOFPosts + 1}`,
     content: `This is the content of blog ${lenOFPosts + 1}`,
     category: "Technology",
     tags: ["Tech" , "Programming" , "Back end"],
     createdAt: date.toISOString() , 
     updatedAt: date.toISOString()
   };


     db.collection('posts')
     .insertOne(newBlogPost)
     .then(() => {
        res.status(201).json(newBlogPost);
     }).catch((err) => {
        res.status(400).json(err);
     });
     

});

//update post 
app.put('/posts/:id' , (req , res) => {

    const ID = req.params.id;

    const date = new Date()


   db.collection('posts')
   .updateOne({id:ID } , {$set: {title: `Blog ${ID} after update`
                                             ,content: "This is the updated content of my first blog post."
                                             , updatedAt: date.toISOString()}})
    .then((res) => {
       res.status(200).json()
    }).catch(err => {
        res.status(400).json({error: err})
    }) 

});

//delete post

app.delete('/posts/:id' , (req , res) => {

   const ID = req.params.id

   db.collection('posts')
   .deleteOne({id: ID})
   .then(() => {
     return res.status(204).json({msg: "no content"})
   }).catch(err => {
      res.status(500).json({error: err})
   })

});

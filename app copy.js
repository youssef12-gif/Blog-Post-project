const exprees = require('express');

const app = exprees();
app.use(exprees.json());

const {connectDb , getDb} = require('./db');

const {MongoClient, ObjectId} = require('mongodb');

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


app.get('/books' , (req , res) => {
   const  page = req.query.p || 0
   const booksPerPage = 3;
   
    let books = [];

   db.collection('books')
   .find()
   .skip(page * booksPerPage)
   .limit(booksPerPage)
   .forEach(book=> books.push(book))
   .then(() => {
      res.status(200).json(books);
   }).catch((err) =>{
      console.error(err);
   });
});

app.get('/books/:id' , (req , res) =>{

    if(!ObjectId.isValid(req.params.id)){
        res.status(500).json({error: "invalid ID"});
    }
        
     db.collection('books')
     .findOne({_id: new ObjectId(req.params.id)})
     .then(doc => { 
         res.status(200).json(doc);
     }).catch((err) => {
        res.status(404).json({error: "this document is not found"});
     })
}) 

app.post('/books' , (req , res)=> {
    const book  = req.body;

    db.collection('books')
    .insertOne(book)
    .then(result => {
        res.status(201).json(result);
    }).catch(err => {
        res.status(500).json({err: "could not post this document"});
    })
})

app.delete('/books/:id' , (req , res)=> {
     if(!ObjectId.isValid(req.params.id)){
        res.status(500).json({error: "invalid ID"});
    }

    db.collection('books')
     .deleteOne({_id: new ObjectId(req.params.id)})
     .then(result => {
         res.status(200).json(result);
     }).catch((err) => {
        res.status(404).json({error: "cannot delete"});
     })
});

app.patch('/books/:id' , (req ,res)=> {

     if(!ObjectId.isValid(req.params.id)){
      return res.status(500).json({error: "invalid ID"});
    }

      const updates = req.body;

      db.collection('books')
       .updateOne({_id: new ObjectId(req.params.id)} , {$set: updates})
       .then(result => {
         res.status(200).json(result);
     }).catch((err) => {
        res.status(500).json({error: "cannot update the document"});
     })

});
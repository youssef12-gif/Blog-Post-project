const {MongoClient} = require('mongodb');

let dbConnection;

module.exports = {
    connectDb: (cb) =>{
        MongoClient.connect('mongodb://localhost:27017/Blog_Posts') 
        .then((client) => {
           dbConnection = client.db();
           return cb();
        }).catch((err) => {
            console.error(err);
            return cb(err);
        });
    } ,

    getDb: () => dbConnection
};
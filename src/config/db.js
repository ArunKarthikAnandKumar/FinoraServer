let mongoose=require('mongoose')
require('dotenv').config()

const connectDB=async()=>{ 
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Connected to MongoDatabaseUrl : '+process.env.MONGO_URI)
    }catch(e){
        let err=new Error('Unable to connect to Database')
        err.status=400
        throw err

    }
}
module.exports=connectDB
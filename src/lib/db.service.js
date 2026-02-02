const { default: mongoose } = require("mongoose")

async function dbConnection(){
    try {
        await mongoose.connect(process.env.dbUri);
        console.log("DB successfully connected !!!");
        
        
    } catch (error) {
        throw new Error(`DB connection error: ${error.message}`)
        
    }
}

module.exports = dbConnection
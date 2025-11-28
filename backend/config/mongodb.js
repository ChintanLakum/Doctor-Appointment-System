import mongoose from "mongoose";

const connectDB = async () => {

    try {
        mongoose.connection.on('connected', () => console.log("DataBase is Connected"))
        await mongoose.connect(`${process.env.MONGODB_URI}/doctorAppointment`)
    } catch (error) {
        console.error(error)
    }

}

export default connectDB
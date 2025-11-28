import doctorModel from '../models/doctorModel.js'
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import appointmentModel from '../models/appointmentModel.js'

const changeAvailablity = async(req, res)=>{
    try {
        console.log(req.body)
        const {docId} = req.body
        const docData = await doctorModel.findById(docId)
        await doctorModel.findByIdAndUpdate(docId, {available: !docData.available})
        res.json({success:true, message: 'Availablity Changed'})
        
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }

}

const doctorsList = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select(['-password', '-email'])
        res.json({success:true, doctors})
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
    
}

const loginDoctor = async (req, res) => {
    try {
        const {email, password } = req.body
        const doctor = await doctorModel.findOne({email})
        console.log(doctor)
        if(!doctor){
            res.json({ success: false, message:"Invalid Credentials" })
        }
        const isMatch = await bcrypt.compare(password, doctor.password)
        if(isMatch){
            const token = jwt.sign({id:doctor._id}, process.env.JWT_SECRET)
             res.json({success:true, token, message:"Login Successfully"})
        }
        else{
            return res.json({ success: false, message:"Incorrect Password" })
        }
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }   
}

const appointmentDoctor = async (req, res) => {
    try {
        const {docId} = req
        const appointments = await appointmentModel.find({ docId })
        res.json({ success: true, appointments })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

const appoinmentCompleted = async (req, res) => {
    try {
       const {docId} = req
       const {appointmentId} = req.body
       const appoinmentData = await appointmentModel.findById(appointmentId)

       if(appoinmentData && appoinmentData.docId === docId){
            await appointmentModel.findByIdAndUpdate(appointmentId, {isCompleted:true})
            return  res.json({ success: true, message:"Appointment Completed" })
       }
       else{
            return  res.json({ success: false, message:"Mark Failed" })
       }
    } catch (error) {
         res.json({ success: false, message: error.message })
    }
}

const appoinmentCancelled = async (req, res) => {
    try {
       const {docId} = req
       const {appointmentId} = req.body
       const appoinmentData = await appointmentModel.findById(appointmentId)

       if(appoinmentData && appoinmentData.docId === docId){
            await appointmentModel.findByIdAndUpdate(appointmentId, {cancelled:true})
            return res.json({ success: true, message:"Appointment Cancelled" })
       }
       else{
            return res.json({ success: false, message:"Cancellation Failed" })
       }
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

const doctorDashboard = async (req, res) => {
    try {
        const {docId} = req
        const appointments = await appointmentModel.find({docId})
        let earnings = 0
        appointments.map((item)=>{
            if(item.isCompleted || item.payment){
                earnings = earnings + item.amount 
            }
        })


        let patients = []

        appointments.map((item)=>{
            if(!patients.includes(item.userId)){
                patients.push(item.userId)
            }
        })

        const dashData = {
            earnings, 
            appointments: appointments.length,
            patients: patients.length,
            latestAppointments: appointments.reverse().slice(0,5)
        }
        res.json({success:true, dashData})
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

const doctorProfile = async (req, res) => {
    try {
       const {docId} = req
    //    console.log(docId, typeof(docId))
       const profileData = await doctorModel.findById(docId).select("-password")
       return res.json({success:true, profileData})
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

const updateDoctorProfile = async (req, res) => {
    try {
        const {docId} = req
        const {fees, address, available} = req.body.updateData
        console.log(fees, address, available)
        await doctorModel.findByIdAndUpdate(docId, {fees, address, available})
        return res.json({success:true, message:"Profile Updated"})
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export {changeAvailablity, doctorsList, loginDoctor, appointmentDoctor, appoinmentCompleted, appoinmentCancelled, doctorDashboard, doctorProfile, updateDoctorProfile}
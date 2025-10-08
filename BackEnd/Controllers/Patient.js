const Appointment = require("../models/Appointment");
const Patient = require("../models/patient");
const Review = require("../models/Review");
const Slot = require("../models/Slots");
const Doctor = require("../models/Doctors");
const Payment = require("../models/Payment");
const Notification = require("../models/Notification");
const Chat =require("../models/Chat");
const bcrypt =require("bcrypt");
const jwt = require("jsonwebtoken");
const { io: getIO, onlineUsers } = require('../Socket');

const RegisterPatient = async (req,res,next)=>{
    const {name,email,password,gender,age,medicalHistory} = req.body;
    if(!name || !email || !password || !gender || !age || !medicalHistory){
        return res.status(400).json({message:'Fill all the details'});
    }
    const User = await Patient.findOne({email});
    if(User){
        return res.status(400).json({ message: "Patient already exists" });
    }
    const hashedPassword = await bcrypt.hash(password,10);
    const patient = await Patient.create({
        name,
        email,
        password: hashedPassword,
        age,
        gender,
        medicalHistory,
      });
      res.status(201).json({
        message: "Patient registered successfully",
        patient: {
          id: patient._id,
          name: patient.name,
          email: patient.email,
          gender:patient.gender,
          medicalHistory:patient.medicalHistory,
          age:patient.age,
        },
      });
}

const LoginPage=async(req,res,next)=>{
  const {email,password} = req.body;
  if(!email || !password){
    return res.status(400).json({message:'Fill all the details '});
  }
  const User = await Patient.findOne({email});
  if(!User){
    return res.status(400).json({
      message:'Invalid Credentials'
    });
  }
  const Ismatch= await bcrypt.compare(password,User.password);
  if(!Ismatch){
    return res.status(400).json({message:'Invalid Usernamee or Password'});
  }
  const token = jwt.sign(
      { id: User._id, role: "patient" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
  );
  res.json({
      message: "Login successful",
      token,
      User: {
        id: User._id,
        name: User.name,
        email: User.email,
      },
    });
}

const Profile = async (req,res)=>{
  try {
    const patient = await Patient.findById(req.user.id).select("-password");
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const BookSlot = async (req, res) => {
  try {
    const io = getIO();
    const { slot_id, doctor_id } = req.body;
    const patient_id = req.user.id;

    console.log("Booking slot for patient:", patient_id);

    const slot = await Slot.findById(slot_id);
    if (!slot || slot.isBooked) {
      return res.status(400).json({ error: "Slot not available" });
    }

    const appointment = new Appointment({
      patient: patient_id,
      doctor: doctor_id,
      slot: slot_id,
      paymentStatus: "Pending",
      status: "Scheduled",
    });

    await appointment.save();

    slot.isBooked = true;
    slot.bookedBy = patient_id;
    await slot.save();

    // --- Notify doctor via Socket.IO ---
    const doctorSocket = onlineUsers[doctor_id];
    if (doctorSocket) {
      io.to(doctorSocket).emit("slotBooked", {
        appointmentId: appointment._id,
        patientId: patient_id,
        message: "A new slot has been booked.",
      });
    }

    res.status(200).json(appointment);
  } catch (error) {
    console.error("Error in BookSlot:", error.message, error.stack);
    res.status(500).json({ message: error.message });
  }
};

const AddReview = async(req,res)=>{
  try{
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Authentication error, user ID not found." });
    }
    const io = getIO();
    const {doctor_id,rating,comment} = req.body;
    const patient_id = req.user.id;
    console.log("patient:", patient_id);
console.log("doctor:", doctor_id);
  const appointment = await Appointment.findOne({
    patient:patient_id,
    doctor:doctor_id,
    status:"Completed",
  });
console.log("Found appointment:", appointment);
  if(!appointment){
    return res.status(400).json({message:'bsdk pehle mil to le doctor se aise hi rating dene aa gya '});
  }
  const review = await Review.create({
    patient:patient_id,
    doctor:doctor_id,
    rating:rating,
    comment:comment,
  });
  await review.save();
  const result = await Review.aggregate([
      { $match: { doctor: review.doctor } },
      { $group: { _id: "$doctor", avgRating: { $avg: "$rating" } } }
    ]);
    console.log(result);
    const avgRating = result.length > 0 ? result[0].avgRating : 0;

    await Doctor.findByIdAndUpdate(doctor_id, { rating: avgRating });
    const doctorSocket = onlineUsers[doctor_id];
    if (doctorSocket) {
      io.to(doctorSocket).emit("newReview", {
        patientId: patient_id,
        rating,
        comment,
        message: "You have a new review from a patient.",
      });
    }

  res.status(200).json(review);
  }catch(error){
    res.status(400).json({message:error.message});
  }
}

const ViewAppointments = async (req,res)=>{
  try{
     const appointments = await Appointment.find({ patient: req.user.id })
            .populate("doctor", "name specialization")
            .populate("slot", "startTime endTime");
        res.status(200).json(appointments);
  }catch(error){
    res.status(500).json({message: error.message});
  }
}

const GetDoctors = async (req,res)=>{
  try{
    const doctors = await Doctor.find();
    res.status(200).json(doctors);
  }catch(error){
    res.status(500).json({message: error.message});
  }
}

const GetAvailableSlots = async (req,res)=>{
  try{
    const slots = await Slot.find({doctor: req.params.doctorId, isBooked: false});
    res.status(200).json(slots);
  }catch(error){
    res.status(500).json({message: error.message});
  }
}

const ViewParticularDoctor = async(req,res)=>{
  try{
      const doctor_id = req.params.id;
      const doctor = await Doctor.findById(doctor_id);
      return res.json(doctor);
  }catch(error){
    res.status(500).json({message:'chle jaa rndi ke'});
  }
}

const CancelSlot = async(req,res)=>{
  try{
    const {slot_id} = req.body;
    const io = getIO();
  const slot = await Slot.findById(slot_id);
  if(!slot || !slot.isBooked){
    return res.json({message:'first book the slot and then cancel it'});
  }
  if(slot.bookedBy.toString() !== req.user.id){
  return res.status(403).json({message: "Not authorized to cancel this slot"});
}

  slot.isBooked = false;
  slot.bookedBy = null;
  await slot.save();

  const appointment = await Appointment.findOne({ slot: slot_id, patient: req.user.id });

    if (appointment) {
      appointment.status = "Cancelled";
      appointment.paymentStatus = "Refunded"; 
      await appointment.save();
    }
    const doctorSocket = onlineUsers[appointment.doctor.toString()];

if (doctorSocket) {
  io.to(doctorSocket).emit("slotCancelled", {
    appointmentId: appointment._id,
    patientId: req.user.id,
    message: "A patient has cancelled their slot.",
  });
}

    res.status(200).json({ message: "Slot cancelled successfully", slot });
  }catch(error){
    return res.status(500).json({message:'error'});
  }
}

const Payment_setup = async(req,res)=>{
  const {appointment_id ,amount,paymentType}=req.body;
  const io = getIO();
  const patient_id = req.user.id;
  const appointment = await Appointment.findById(appointment_id);
  if(appointment.paymentStatus == 'Paid'){
    return res.json({message:'already paid'});
  }

  //stripe logic 



  if(appointment.status == 'Scheduled' && appointment.paymentStatus == 'Pending'){
    const pay=await Payment.create({
      appointment:appointment_id,
      doctor:appointment.doctor,
      patient:patient_id,
      amount:amount,
      paymentType:paymentType,
      status:"Paid",
    });
    
    appointment.paymentStatus = "Paid"; 
    await appointment.save();
    console.log(pay);

     const doctorSocket = onlineUsers[appointment.doctor.toString()];
    if (doctorSocket) {
        io.to(doctorSocket).emit("paymentCompleted", {
            appointmentId: appointment._id,
            patientId: patient_id,
            amount,
            message: "A patient has completed the payment for their appointment.",
        });
    }

    return res.json(pay);
  } 
}

const GetNotifications = async (req, res) => {
  try {
    const patient_id = req.user.id;
    
    const notifications = await Notification.find({
      patient: patient_id,
    })
      .populate("doctor", "name email") 
      .populate("appointment")      
      .sort({ createdAt: -1 });

    return res.status(200).json(notifications);
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


const GetChatHistory = async(req,res)=>{
   try {
        const { doctorId } = req.params;
        const patientId = req.user.id;

        const chat = await Chat.findOne({
            patient: patientId,
            doctor: doctorId,
        });

        if (!chat) {
            return res.status(404).json({ messages: [] }); 
        }

        res.status(200).json(chat.messages);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error." });
    }
}

module.exports = {RegisterPatient , LoginPage, Profile ,BookSlot , AddReview , ViewAppointments , GetDoctors , GetAvailableSlots , ViewParticularDoctor , CancelSlot , Payment_setup , GetNotifications , GetChatHistory};
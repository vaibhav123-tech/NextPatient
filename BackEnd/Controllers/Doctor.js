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

const RegisterDoctor = async(req,res)=>{
    try{
        const {name,specialization,age,email,phone,experience,password} = req.body;
    if(!name || !email || !phone || !specialization || !age || !password){
        return res.status(400).json({message:'Fill all the details'});
    }
    const user =await Doctor.findOne({email});
    if(user){
        return res.status(400).json({message:'Already Present'});
    }
    const hashedPassword =await bcrypt.hash(password,10);
    const doctor =await Doctor.create({
        name:name,
        specialization:specialization,
        age:age,
        email:email,
        phone:phone,
        experience:experience,
        password:hashedPassword,
    });
     const doctorResponse = {
            id: doctor._id,
            name: doctor.name,
            email: doctor.email,
            specialization: doctor.specialization
        }
    return res.status(200).json(doctorResponse);
    } catch(error){
        return res.status(400).json({message:'error'});
    }
}

const LoginDoctor = async(req,res)=>{
    try{
        const {email,password} = req.body;
    if(!email || !password){
        return res.status(400).json({message:'Fill all the details'});
    }
    const doctor =await  Doctor.findOne({email});
    if(!doctor){
        return res.status(400).json({message:'user not exists'});
    }
    const ismatched = await bcrypt.compare(password,doctor.password);
    if(!ismatched){
        return res.status(400).json({message:'Incorrect Password'});
    }
    const token = jwt.sign(
        {id:doctor._id , role:"doctor"},
        process.env.JWT_SECRET,
        {expiresIn:"1d"},
    )
    res.json(
        {   message:'login successful',
            token,
            doctor:{
                id:doctor._id,
                email:doctor.email,
                name:doctor.name,
            }
        }
    )
    }catch(error){
        return res.status(500).json({message:'error'});
    }
}

const GetProfile = async(req,res)=>{
    try{
        const doctor = await Doctor.findById(req.doctor.id).select("-password");
         if (!doctor) {
            return res.status(404).json({ message: "Doctor not found." });
        }
        res.json(doctor);
    }catch(error){
        return res.status(500).json({message:'error'});
    }
}

const UpdateProfile = async(req,res)=>{
    try{
        const doctor = await Doctor.findByIdAndUpdate(req.doctor.id,req.body,{
        new:true,
    }).select("-password");

    if (!doctor) {
        return res.status(404).json({ message: "Doctor profile not found." });
    }
    res.status(200).json(doctor);
    }catch(error){
        return res.status(500).json({message:'error'});
    }
}

const DeleteProfile = async(req,res)=>{
    try{
        const doctor = await Doctor.findByIdAndDelete(req.doctor.id);
        if(!doctor){
            return res.status(404).json({message:'profile does nto exists'});
        }
        return res.status(200).json({message:'Doctor profile deleted'});
    }catch(error){
        return res.status(500).json({message:'error'});
    }
}

const CreateSlot = async (req, res) => {
    try {
        const { start_time, end_time, price ,date} = req.body;
        const doctor_id = req.doctor._id;

        if (start_time == null || end_time == null || !price || !date) {
            return res.status(400).json({ message: 'Fill all the details' });
        }

        // Convert to numbers
        const startHour = Number(start_time);
        const endHour = Number(end_time);

        if (isNaN(startHour) || isNaN(endHour)) {
            return res.status(400).json({ message: "Start and End times must be numbers" });
        }

        if (startHour >= endHour || startHour < 0 || endHour > 24) {
            return res.status(400).json({ message: 'Enter a correct time slot' });
        }

        const timezoneOffset = '+05:30';

        // 2. Build full ISO 8601 date strings with the correct timezone
        // This creates a string like "2025-09-30T06:00:00.000+05:30"
        const startTimeString = `${date}T${String(startHour).padStart(2, '0')}:00:00.000${timezoneOffset}`;
        const endTimeString = `${date}T${String(endHour).padStart(2, '0')}:00:00.000${timezoneOffset}`;

        // 3. Create Date objects from these timezone-aware strings.
        // The Date constructor will correctly convert this to a UTC timestamp for storage.
        const startTimeObj = new Date(startTimeString);
        const endTimeObj = new Date(endTimeString);
        // Check overlap
        const overlapSlots = await Slot.findOne({
            doctor: doctor_id,
            startTime: { $lt: endTimeObj },
            endTime: { $gt: startTimeObj },
            date:date,
        });

        if (overlapSlots) {
            return res.status(409).json({
                message: "This time slot overlaps with an existing slot.",
                existingSlot: overlapSlots,
            });
        }

        const slot = await Slot.create({
            doctor: doctor_id,
            startTime: startTimeObj,
            endTime: endTimeObj,
            price: price,
            date:date,
        });

        return res.status(201).json(slot);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Error creating slot' });
    }
};

const SlotSchedule = async(req,res)=>{
    try{
        const slots = await Slot.find({
        doctor:req.doctor.id,
        isBooked:true,
    }).populate("bookedBy",'name email');

    if(!slots || slots.length === 0){
        return res.status(400).json({message:'no slots are booked yet'});
    }

    return res.status(201).json({
        slots
    });
    }
    
    catch(error){
        return res.status(400).json({message:'error'});
    }
}

const SendNotificationForBeingLate = async (req, res) => {
  try {
    const { appointment_id } = req.params;
    const doctor_id = req.doctor.id;

    const appointment = await Appointment.findById(appointment_id)
      .populate("patient")
      .populate("slot");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found." });
    }

    if (appointment.doctor.toString() !== doctor_id) {
      return res.status(403).json({ message: "You are not authorized to send a notification for this appointment." });
    }

    if (appointment.status !== "Scheduled") {
      return res.status(400).json({ message: "Notification can only be sent for scheduled appointments." });
    }

    const patient_id = appointment.patient._id;

    const notification = await Notification.create({
      patient: patient_id,
      doctor: doctor_id,
      type: "MissedAppointment",
      message: `Your appointment scheduled at ${new Date(
        appointment.slot.startTime
      ).toLocaleString()} is about to start. Please be on time.`,
    });

    return res.status(201).json(notification);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error sending notification." });
  }
};


const MarkAppointmentCompleted = async (req, res) => {
  try {
    const { appointment_id } = req.params;
    const doctor_id = req.doctor.id;

    const appointment = await Appointment.findById(appointment_id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found." });
    }

    if (appointment.doctor.toString() !== doctor_id) {
      return res.status(403).json({ message: "You are not authorized to update this appointment." });
    }

    if (appointment.status !== "Scheduled") {
      return res.status(400).json({ message: "Only scheduled appointments can be marked as completed." });
    }

    appointment.status = "Completed";
    await appointment.save();

    return res.status(200).json({
      message: "Appointment marked as completed successfully.",
      appointment,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error marking appointment as completed." });
  }
}

const NoShow = async(req,res)=>{
    try{
        const {appointment_id} = req.params;
    const doctor = req.doctor.id;
    const appointment =await Appointment.findById(appointment_id);

     if (!appointment) {
        return res.status(404).json({ message: "Appointment not found." });
    }

    if (appointment.doctor.toString() !== doctor){
        return res.status(403).json({ message: "You are not authorized to modify this appointment." });
    }

    if(appointment.status == "Completed" || appointment.status == "Cancelled"){
        return res.status(201).json({message:'Can not make it no show '});
    }
    appointment.status = "No-show";
    await appointment.save();

    const slot = await Slot.findById(appointment.slot);

    if(slot){
        slot.isBooked = false;
        slot.bookedBy = null;
        await slot.save();
    }
    
    const alterAppointments = await Appointment.find({
        doctor:doctor,
        status:'Scheduled',
        slot:{$gt : appointment.slot},
    }).populate('patient','_id');

    const notification = alterAppointments.map((mpp)=>{
        return Notification.create({
            patient:mpp.patient._id,
            doctor:doctor,
            type:'SlotAvailable',
            message:'An earlier slot with your doctor has become available. Check the schedule to see if you can reschedule.'
        })
    })
    await Promise.all(notification);
    //web socket logic 
    return res.status(200).json({message:'done'});
    }catch(error){
        return res.status(400),json({message:'error'});
    }
}

const GetDoctorAppointments = async (req, res) => {
  try {
    const doctor_id = req.doctor.id;
    const appointments = await Appointment.find({ doctor: doctor_id })
      .populate("patient", "name email phone")   // get patient info
      .populate("slot")                          // get slot info
      .sort({ "slot.startTime": 1 });            // upcoming first

    if (!appointments || appointments.length === 0) {
      return res.status(404).json({ message: "No appointments found." });
    }

    return res.status(200).json(appointments);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error fetching appointments" });
  }
};

const CancelAppointment = async (req, res) => {
  try {
    const { appointment_id } = req.params;
    const doctor_id = req.doctor.id;

    const appointment = await Appointment.findById(appointment_id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found." });
    }

    if (appointment.doctor.toString() !== doctor_id) {
      return res.status(403).json({ message: "You are not authorized to cancel this appointment." });
    }

    if (appointment.status === "Completed") {
      return res.status(400).json({ message: "Appointment already completed." });
    }

    appointment.status = "Cancelled";
    appointment.paymentStatus = "Refunded";
    await appointment.save();

    // Free the slot without validation error
    await Slot.findByIdAndUpdate(
      appointment.slot,
      { isBooked: false, bookedBy: null },
      { runValidators: false }
    );

    await Notification.create({
      appointment: appointment_id,
      doctor: doctor_id,
      patient: appointment.patient,
      type: "CancelledAppointment",
      message: "Your appointment has been cancelled. Refund has been initiated."
    });

    return res.status(200).json({ message: "Appointment cancelled and slot freed." });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error while cancelling appointment." });
  }
};

module.exports = {RegisterDoctor,LoginDoctor,GetProfile ,GetDoctorAppointments, UpdateProfile , DeleteProfile , CreateSlot , SlotSchedule,SendNotificationForBeingLate,MarkAppointmentCompleted , NoShow,CancelAppointment};
const jwt = require("jsonwebtoken");
const Doctor = require("../models/Doctors");
const Patient = require("../models/patient");

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            if (decoded.role === 'doctor') {
                req.doctor = await Doctor.findById(decoded.id).select("-password");
            } else if (decoded.role === 'patient') {
                req.user = await Patient.findById(decoded.id).select("-password");
            } else {
                 return res.status(401).json({ message: "Not authorized, invalid role in token" });
            }

            if (!req.doctor && !req.user) {
                 return res.status(401).json({ message: "Not authorized, user not found" });
            }

            next(); 
        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: "Not authorized, token failed" });
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }
};

module.exports = { protect };

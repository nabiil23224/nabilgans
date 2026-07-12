require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const response = require("./utils/response");
const authRoutes = require("./routes/authRoutes");
const patientRoutes = require("./routes/patientRoutes");
const blockchainRoutes = require("./routes/blockchainRoutes");
const insuranceRoutes = require("./routes/insuranceRoutes");
const clinicRoutes = require("./routes/clinicRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const roomRoutes = require("./routes/roomRoutes");
const tariffRoutes = require("./routes/tariffRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const serviceTypeRoutes = require("./routes/serviceTypeRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const rmeRoutes = require("./routes/rmeRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const icd10Routes = require("./routes/icd10Routes");
const reportRoutes = require("./routes/reportRoutes");

const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const app = express();


connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/blockchain", blockchainRoutes);
app.use("/api/insurances", insuranceRoutes);
app.use("/api/service-types", serviceTypeRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/clinics", clinicRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/tariffs", tariffRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/rme", rmeRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/icd10", icd10Routes);
app.use("/api/report", reportRoutes);

app.get("/", (req, res) => {
  return response.success(res, {
    message: "Api berjalan dengan baik",
  });
});

// Middleware untuk menangani endpoint yang tidak ditemukan
app.use(notFound);

// Middleware untuk menangani error
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
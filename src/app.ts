import express from "express";
import paymentRoutes from "./routes/payment.routes";
import disbursementRoutes from "./routes/disbursement.routes";

const app = express();

app.use(express.json());

app.use("/payments", paymentRoutes);
app.use("/disbursements", disbursementRoutes);

export default app;
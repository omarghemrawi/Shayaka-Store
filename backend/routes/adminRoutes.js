import express from "express";
import { adminLogin } from "../controllers/adminController.js";
// import { addProduct } from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", adminLogin);
// router.post("/addProduct", addProduct);

export default router;

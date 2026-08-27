import express from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { 
  getAllProducts, 
  getRetailProducts,   // 🔥 IMPORTED
  getResaleProducts,   // 🔥 IMPORTED
  createProduct, 
  createPaymentOrder, 
  getProductsByUser 
} from "../controllers/product.controller.js";

const router = express.Router();

router.get("/", getAllProducts); 

// 🔥 NEW ROUTES ADDED
router.get("/retail", getRetailProducts);
router.get("/resale", getResaleProducts);

router.post("/add", upload.single("image"), createProduct);
router.post("/payment/create-order", createPaymentOrder);
router.get("/user/:sellerId", getProductsByUser);

export default router;
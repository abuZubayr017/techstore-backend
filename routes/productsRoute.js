import express from "express";
const router = express.Router()
import fs from "fs"
import { authMiddleware, sellerOnly } from "../middleware/authMiddleware.js";
import Product from "../models/Product.js";
import { ObjectId } from "mongodb";
import { createProduct, getAllProducts, getlookProducts, getProduct } from "../controller/productController.js";
import uploadImg from "../middleware/upload.js";

router.get("/", getAllProducts)

router.get("/:id", getProduct)

router.get("/match/seller", getlookProducts)

router.post("/create", authMiddleware, sellerOnly, uploadImg.single("product_img"), createProduct);



export default router;
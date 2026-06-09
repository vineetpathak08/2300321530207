import { Router } from "express";
import { optimize } from "../controllers/optimization.controller";

const router = Router();

router.get("/", optimize);

export default router;
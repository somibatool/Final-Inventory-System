import { Router } from "express";
import { getAggregatedReport, getDashboardStats, getUsageTrend, getTransactionHistory } from "../controllers/reportController.js";

const router = Router();

router.get("/summary", getAggregatedReport); // ?type=daily|weekly|monthly
router.get("/dashboard", getDashboardStats);
router.get("/usage-trend", getUsageTrend); // ?days=7
router.get("/history", getTransactionHistory);

export default router;

const express = require("express");

const router = express.Router();

const blockchainController = require("../controllers/blockchainController");
const { protect } = require("../middleware/authMiddleware");
router.get("/verify", blockchainController.verify);
router.get("/explorer", blockchainController.explorer);
router.get("/block/:index", blockchainController.blockDetail);
router.get("/integrity/:entity/:entityId", blockchainController.checkIntegrity);
/**
 * Recover data pasien dari blockchain
 */
router.post("/recover/:blockIndex", blockchainController.recover);
module.exports = router;
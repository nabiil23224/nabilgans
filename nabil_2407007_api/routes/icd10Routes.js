const express = require("express");
const router = express.Router();

const controller = require("../controllers/icd10Controller");

/* ===========================
   CRUD
=========================== */
router.get("/", controller.index);
router.get("/all", controller.all);
router.get("/search", controller.search);
router.get("/:id", controller.show);

router.post("/", controller.store);
router.put("/:id", controller.update);
router.delete("/:id", controller.destroy);

router.get("/:id/versions", controller.versions);

module.exports = router;
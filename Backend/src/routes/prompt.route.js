const {authMiddleware, optionalAuthMiddleware} = require("../middlewares/auth.middleware");
const promptController = require("../controllers/prompt.controller");

const router = require("express").Router();

/* CRUD Operations */
// For creating a prompt
router.post("/prompts", authMiddleware, promptController.createPrompt);

// For getting all public prompts
router.get("/prompts/public", promptController.getPrompt);

// For getting all prompts of a user whether it is public or private
router.get("/prompts/my", authMiddleware, promptController.getMyPrompt);

// For Opening a specific prompt whether it is public or private 
router.get("/prompts/:id", optionalAuthMiddleware, promptController.getSpecificPrompt);

// For updating a specific prompt of a user that created it
router.patch("/prompts/:id", authMiddleware, promptController.updatePrompt);

// For deleting a specific prompt of a user that created it
router.delete("/prompts/:id", authMiddleware, promptController.deletePrompt);

module.exports = router;
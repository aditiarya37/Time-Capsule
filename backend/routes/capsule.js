import express from "express";
import { body, validationResult } from "express-validator";
import axios from "axios";

const router = express.Router();

const validateCapsule = [
  body("message_text").notEmpty().withMessage("Message cannot be empty"),
  body("recipient_email").isEmail().withMessage("Invalid email address"),
  body("delivery_date").isISO8601().withMessage("Invalid date format"),
  body("message_type")
    .isIn(["future_self", "friend", "secret"])
    .withMessage("Invalid message type"),
  body("self_destruct")
    .isBoolean()
    .withMessage("self_destruct must be boolean"),
];

// POST /api/capsule/create
router.post("/create", validateCapsule, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((e) => e.msg),
    });
  }

  const {
    message_text,
    recipient_email,
    delivery_date,
    message_type,
    self_destruct,
  } = req.body;

  const fiveMinutes = 5 * 60 * 1000;
  if (new Date(delivery_date).getTime() <= Date.now() + fiveMinutes) {
    return res.status(400).json({
      success: false,
      errors: ["Delivery date must be at least 5 minutes from now."],
    });
  }

  try {
    const response = await axios.post(process.env.N8N_WEBHOOK_URL, {
      message_text,
      recipient_email,
      delivery_date,
      message_type,
      self_destruct: Boolean(self_destruct),
    });

    return res.status(200).json({
      success: true,
      message: "Your time capsule has been sealed.",
      data: response.data,
    });
  } catch (error) {
    console.error("n8n webhook error:", error.message);
    return res.status(500).json({
      success: false,
      errors: ["Failed to seal your capsule. Please try again."],
    });
  }
});

export default router;

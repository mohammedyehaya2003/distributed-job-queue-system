const { body, validationResult } = require("express-validator");

const validateJob = [
  body("type")
    .notEmpty()
    .withMessage("Job type is required")
    .isIn(["EMAIL", "REPORT", "IMAGE"])
    .withMessage("Invalid job type"),

  body("payload")
    .notEmpty()
    .withMessage("Payload is required"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    next();
  },
];

module.exports = validateJob;
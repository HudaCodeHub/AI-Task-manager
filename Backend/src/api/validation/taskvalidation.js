

const validateTask = [
  body('title').not().isEmpty().withMessage('Title is required'),
  body('description').optional(),
  body('status').isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

export default validateTask;
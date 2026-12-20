export const validateBody = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: parsed.error.issues.map(x => x.message).join(", ") });
  req.body = parsed.data;
  next();
};

export default async (req, res) => {
  const body = req.body;
  res.json({ success: true, received: body });
};

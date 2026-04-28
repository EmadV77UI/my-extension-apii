export default function handler(req, res) {
  if (req.headers["x-key"] !== "12345") {
    return res.status(403).send("no");
  }

  res.status(200).json({ ok: true });
}
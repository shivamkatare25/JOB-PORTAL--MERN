
const router = require("express").Router();
const Job = require("../models/Job");
const auth = require("../middleware/auth");

router.get("/", async (_,res)=>{
  const jobs = await Job.find();
  res.json(jobs);
});

router.post("/", auth, async (req,res)=>{
  const job = await Job.create(req.body);
  res.json(job);
});

module.exports = router;

import Analysis from "../models/Analysis.js";
import { extractResumeText } from "../services/parser.js";
import { analyzeResume } from "../services/openaiService.js";

// POST /api/analysis  (multipart: resume file + jobDescription + jobTitle)
export async function createAnalysis(req, res) {
  const { jobDescription = "", jobTitle = "", resumeText: pastedText } = req.body;

  if (!jobDescription.trim()) {
    return res.status(400).json({ message: "Job description is required" });
  }

  // Resume text comes either from an uploaded file or pasted text.
  let resumeText = pastedText?.trim() || "";
  let fileName = "pasted-text";

  if (req.file) {
    fileName = req.file.originalname;
    resumeText = await extractResumeText(req.file.buffer, req.file.mimetype);
  }

  if (!resumeText || resumeText.length < 50) {
    return res
      .status(400)
      .json({ message: "Could not read enough text from the resume" });
  }

  const report = await analyzeResume(resumeText, jobDescription);

  const analysis = await Analysis.create({
    user: req.user._id,
    fileName,
    jobTitle,
    resumeText,
    jobDescription,
    scores: report.scores || {},
    hiringRecommendation: report?.finalReport?.hiringRecommendation || "",
    report,
  });

  return res.status(201).json(analysis);
}

// GET /api/analysis  (list current user's analyses, newest first)
export async function listAnalyses(req, res) {
  const items = await Analysis.find({ user: req.user._id })
    .select("fileName jobTitle scores hiringRecommendation createdAt")
    .sort({ createdAt: -1 });
  return res.json(items);
}

// GET /api/analysis/:id
export async function getAnalysis(req, res) {
  const item = await Analysis.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!item) return res.status(404).json({ message: "Analysis not found" });
  return res.json(item);
}

// DELETE /api/analysis/:id
export async function deleteAnalysis(req, res) {
  const item = await Analysis.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!item) return res.status(404).json({ message: "Analysis not found" });
  return res.json({ message: "Deleted" });
}

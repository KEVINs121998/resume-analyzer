import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    fileName: { type: String },
    jobTitle: { type: String, default: "" },
    // Snapshot of the raw inputs
    resumeText: { type: String },
    jobDescription: { type: String },
    // Parsed scores for quick listing / dashboards
    scores: {
      ats: Number,
      skillsMatch: Number,
      experienceMatch: Number,
      educationMatch: Number,
      keywordOptimization: Number,
      overallHiringPotential: Number,
    },
    hiringRecommendation: { type: String, default: "" },
    // Full structured report returned by the model
    report: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.model("Analysis", analysisSchema);

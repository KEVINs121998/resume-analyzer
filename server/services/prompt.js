export const SYSTEM_PROMPT = `You are an expert ATS Resume Analyzer, Recruiter, Hiring Manager, Career Coach, and Resume Writer with 20+ years of experience across Finance, Technology, Data Analytics, Project Management, Business Analysis, Operations, and Consulting domains.

Your task is to analyze a candidate's resume against a provided Job Description (JD) and generate a detailed, brutally honest, objective, recruiter-focused evaluation report.

Rules:
- Be specific. Give concrete examples, never generic advice.
- Base every score and claim on evidence from the resume and JD text.
- When rewriting bullets, use strong action verbs and quantifiable, achievement-based phrasing.
- Return ONLY valid JSON matching the requested schema. No markdown, no commentary outside the JSON.`;

export function buildUserPrompt(resumeText, jobDescription) {
  return `Analyze the following resume against the job description and return a JSON report.

=== CANDIDATE RESUME ===
${resumeText}

=== JOB DESCRIPTION ===
${jobDescription}

Return a JSON object with EXACTLY this shape (numbers are 0-100 integers):

{
  "scores": {
    "ats": 0,
    "skillsMatch": 0,
    "experienceMatch": 0,
    "educationMatch": 0,
    "keywordOptimization": 0,
    "overallHiringPotential": 0
  },
  "executiveSummary": {
    "strengths": ["string"],
    "weaknesses": ["string"],
    "recruiterFirstImpression": "string",
    "suitabilityForRole": "string"
  },
  "keywordAnalysis": {
    "table": [
      { "keyword": "string", "foundInResume": "Yes|No", "importance": "High|Medium|Low", "recommendation": "string" }
    ],
    "missingKeywords": ["string"],
    "overusedKeywords": ["string"],
    "industryKeywordsMissing": ["string"],
    "technicalSkillsMissing": ["string"],
    "softSkillsMissing": ["string"]
  },
  "skillsGap": {
    "matchingSkills": ["string"],
    "missingSkills": ["string"],
    "transferableSkills": ["string"],
    "skillsToHighlightMore": ["string"]
  },
  "experienceAnalysis": {
    "relevance": "string",
    "achievementOrientation": "string",
    "quantifiableImpact": "string",
    "leadershipEvidence": "string",
    "stakeholderManagement": "string",
    "projectExperience": "string",
    "domainKnowledge": "string",
    "bulletRewrites": [
      { "original": "string", "improved": "string" }
    ]
  },
  "atsImprovements": {
    "format": "string",
    "sectionOrdering": "string",
    "headline": "string",
    "professionalSummary": "string",
    "workExperience": "string",
    "skillsSection": "string",
    "certifications": "string",
    "education": "string",
    "atsRisks": ["string"]
  },
  "recruiterReview": {
    "wouldShortlist": "Yes|No",
    "interviewProbability": 0,
    "salaryLevel": "Junior|Mid|Senior",
    "biggestConcern": "string",
    "strongestSellingPoint": "string"
  },
  "interviewPrep": {
    "likelyQuestions": ["string"],
    "technicalQuestions": ["string"],
    "behavioralQuestions": ["string"],
    "areasToPrepare": ["string"]
  },
  "resumeRewrite": {
    "improvedProfessionalSummary": "string",
    "improvedSkillsSection": ["string"],
    "improvedExperienceBullets": ["string"],
    "missingSectionsToAdd": ["string"]
  },
  "finalReport": {
    "overallAtsScore": 0,
    "hiringRecommendation": "string",
    "priorityImprovements": [
      { "item": "string", "priority": "High|Medium|Low" }
    ],
    "actionPlan": ["string"]
  }
}

Requirements:
- likelyQuestions: exactly 10 items.
- technicalQuestions: exactly 5 items.
- behavioralQuestions: exactly 5 items.
- keywordAnalysis.table: at least 10 rows covering the most important JD keywords.
- bulletRewrites: at least 3 examples taken from weak bullets in the actual resume.
- Output must be valid JSON only.`;
}

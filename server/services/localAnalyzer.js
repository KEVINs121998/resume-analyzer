const STOP_WORDS = new Set([
  "and",
  "the",
  "for",
  "with",
  "that",
  "this",
  "from",
  "are",
  "you",
  "your",
  "will",
  "our",
  "have",
  "has",
  "but",
  "not",
  "all",
  "can",
  "job",
  "role",
  "work",
  "team",
  "teams",
  "experience",
  "skills",
  "ability",
]);

const SOFT_SKILLS = [
  "communication",
  "leadership",
  "collaboration",
  "stakeholder",
  "problem solving",
  "analytical",
  "ownership",
  "presentation",
];

const TECH_SKILLS = [
  "javascript",
  "react",
  "node",
  "express",
  "mongodb",
  "sql",
  "python",
  "java",
  "api",
  "aws",
  "azure",
  "docker",
  "kubernetes",
  "git",
  "excel",
  "power bi",
  "tableau",
  "agile",
  "scrum",
  "testing",
];

function normalize(text = "") {
  return text.toLowerCase().replace(/[^a-z0-9+#.\s-]/g, " ");
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function includesTerm(text, term) {
  return new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(text);
}

function extractKeywords(text, limit = 14) {
  const normalized = normalize(text);
  const phrases = unique([...TECH_SKILLS, ...SOFT_SKILLS].filter((term) => includesTerm(normalized, term)));
  const words = normalized
    .split(/\s+/)
    .filter((word) => word.length > 3 && !STOP_WORDS.has(word) && !/^\d+$/.test(word));

  const counts = new Map();
  for (const word of words) counts.set(word, (counts.get(word) || 0) + 1);

  const rankedWords = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([word]) => word);

  return unique([...phrases, ...rankedWords]).slice(0, limit);
}

function sentenceSamples(text, count = 3) {
  return text
    .split(/\n|(?<=[.!?])\s+/)
    .map((line) => line.trim().replace(/^[-*•]\s*/, ""))
    .filter((line) => line.length > 20)
    .slice(0, count);
}

export function analyzeResumeLocally(resumeText, jobDescription, reason = "AI service unavailable") {
  const resume = normalize(resumeText);
  const jdKeywords = extractKeywords(jobDescription, 14);
  const found = jdKeywords.filter((keyword) => includesTerm(resume, keyword));
  const missing = jdKeywords.filter((keyword) => !includesTerm(resume, keyword));
  const matchingSkills = unique([...TECH_SKILLS, ...SOFT_SKILLS].filter((skill) => includesTerm(resume, skill)));
  const missingSkills = unique([...TECH_SKILLS, ...SOFT_SKILLS].filter((skill) => includesTerm(normalize(jobDescription), skill) && !includesTerm(resume, skill)));
  const keywordScore = jdKeywords.length ? (found.length / jdKeywords.length) * 100 : 55;
  const hasNumbers = /\d+%|\$\d+|\b\d+\+?\b/.test(resumeText);
  const hasEducation = /degree|bachelor|master|university|college|education/i.test(resumeText);
  const hasProjects = /project|implemented|built|developed|managed|delivered/i.test(resumeText);

  const scores = {
    ats: clamp(keywordScore * 0.7 + (hasEducation ? 10 : 0) + (hasNumbers ? 10 : 0)),
    skillsMatch: clamp(keywordScore),
    experienceMatch: clamp(keywordScore * 0.65 + (hasProjects ? 20 : 5)),
    educationMatch: hasEducation ? 75 : 45,
    keywordOptimization: clamp(keywordScore),
    overallHiringPotential: clamp(keywordScore * 0.65 + (hasNumbers ? 10 : 0) + (hasProjects ? 10 : 0)),
  };

  const keywordTable = jdKeywords.slice(0, 10).map((keyword, index) => {
    const isFound = found.includes(keyword);
    return {
      keyword,
      foundInResume: isFound ? "Yes" : "No",
      importance: index < 5 ? "High" : "Medium",
      recommendation: isFound
        ? `Keep ${keyword} visible in your summary, skills, or experience bullets.`
        : `Add truthful evidence for ${keyword} if you have this experience.`,
    };
  });

  const bullets = sentenceSamples(resumeText, 3);
  const bulletRewrites = (bullets.length ? bullets : ["Responsible for tasks related to the role."]).map((line) => ({
    original: line,
    improved: `Strengthen this by adding scope, tools, action, and measurable business impact: ${line}`,
  }));

  const recommendation =
    scores.overallHiringPotential >= 75
      ? "Strong fit after targeted keyword tuning."
      : scores.overallHiringPotential >= 55
        ? "Possible fit, but the resume needs stronger JD alignment."
        : "Weak fit until missing keywords, quantified impact, and role-specific evidence are added.";

  return {
    generatedBy: "local-fallback",
    fallbackReason: reason,
    scores,
    executiveSummary: {
      strengths: matchingSkills.slice(0, 5).length
        ? matchingSkills.slice(0, 5).map((skill) => `Resume mentions ${skill}.`)
        : ["Resume text was readable and long enough to analyze."],
      weaknesses: missing.slice(0, 5).length
        ? missing.slice(0, 5).map((keyword) => `Missing or weak evidence for ${keyword}.`)
        : ["Add more measurable outcomes and role-specific keywords."],
      recruiterFirstImpression: "This is a rule-based fallback report because the AI provider could not complete the request.",
      suitabilityForRole: recommendation,
    },
    keywordAnalysis: {
      table: keywordTable,
      missingKeywords: missing.slice(0, 8),
      overusedKeywords: [],
      industryKeywordsMissing: missing.slice(0, 4),
      technicalSkillsMissing: missingSkills.filter((skill) => TECH_SKILLS.includes(skill)).slice(0, 6),
      softSkillsMissing: missingSkills.filter((skill) => SOFT_SKILLS.includes(skill)).slice(0, 6),
    },
    skillsGap: {
      matchingSkills: matchingSkills.slice(0, 10),
      missingSkills: missingSkills.slice(0, 10),
      transferableSkills: matchingSkills.slice(0, 5),
      skillsToHighlightMore: found.slice(0, 6),
    },
    experienceAnalysis: {
      relevance: `The resume matches ${found.length} of ${jdKeywords.length || 0} extracted job-description keywords.`,
      achievementOrientation: hasNumbers
        ? "Some quantified evidence appears in the resume."
        : "Add numbers, percentages, scale, revenue, time saved, or volume handled.",
      quantifiableImpact: hasNumbers ? "Present but should be made more prominent." : "Weak; quantify your strongest achievements.",
      leadershipEvidence: includesTerm(resume, "leadership") || includesTerm(resume, "managed") ? "Some leadership language appears." : "Add leadership, ownership, or cross-functional examples if accurate.",
      stakeholderManagement: includesTerm(resume, "stakeholder") ? "Stakeholder experience appears." : "Mention stakeholder collaboration if it is relevant to your background.",
      projectExperience: hasProjects ? "Project delivery language appears." : "Add 2-3 project examples aligned with the job description.",
      domainKnowledge: found.length ? "Some domain alignment is visible through matched keywords." : "Domain alignment is not clear from the resume text.",
      bulletRewrites,
    },
    atsImprovements: {
      format: "Use standard headings, simple bullets, and avoid tables/images for core resume content.",
      sectionOrdering: "Place summary, skills, experience, projects, education, and certifications in a predictable order.",
      headline: "Add a role-aligned headline that mirrors the target job title.",
      professionalSummary: "Include 3-4 lines with target role, core skills, domain strengths, and measurable impact.",
      workExperience: "Start bullets with action verbs and include tools, scope, and outcomes.",
      skillsSection: "Group skills by category and include exact JD keywords you can honestly support.",
      certifications: "Add relevant certifications or coursework if they support missing requirements.",
      education: "Keep education clear and concise with degree, institution, and relevant coursework if useful.",
      atsRisks: missing.slice(0, 5).map((keyword) => `Missing keyword: ${keyword}`),
    },
    recruiterReview: {
      wouldShortlist: scores.overallHiringPotential >= 65 ? "Yes" : "No",
      interviewProbability: scores.overallHiringPotential,
      salaryLevel: scores.experienceMatch >= 70 ? "Mid" : "Junior",
      biggestConcern: missing[0] ? `Missing visible evidence for ${missing[0]}.` : "Needs stronger quantified impact.",
      strongestSellingPoint: matchingSkills[0] ? `Visible experience with ${matchingSkills[0]}.` : "Readable resume content.",
    },
    interviewPrep: {
      likelyQuestions: [
        "Walk me through your most relevant experience for this role.",
        "Which project best proves you can do this job?",
        "What tools or methods did you use most often?",
        "How did you measure success in your previous work?",
        "Describe a difficult problem you solved.",
        "How do you prioritize competing tasks?",
        "What part of this job description matches your strengths?",
        "Where would you need ramp-up time?",
        "Tell me about a time you worked with stakeholders.",
        "Why are you interested in this role?",
      ],
      technicalQuestions: found.slice(0, 5).map((keyword) => `How have you used ${keyword} in a real project?`),
      behavioralQuestions: [
        "Tell me about a time you handled ambiguity.",
        "Tell me about a time you resolved a conflict.",
        "Tell me about a missed deadline and what you learned.",
        "Tell me about a time you influenced without authority.",
        "Tell me about your proudest measurable achievement.",
      ],
      areasToPrepare: missing.slice(0, 6),
    },
    resumeRewrite: {
      improvedProfessionalSummary: `Target-role candidate with experience across ${matchingSkills.slice(0, 4).join(", ") || "relevant responsibilities"}. Strengthen this summary with quantified outcomes and the exact job-description keywords you can prove.`,
      improvedSkillsSection: unique([...found, ...matchingSkills]).slice(0, 12),
      improvedExperienceBullets: bulletRewrites.map((item) => item.improved),
      missingSectionsToAdd: ["Role-aligned summary", "Core skills grouped by category", "Selected projects with measurable outcomes"],
    },
    finalReport: {
      overallAtsScore: scores.ats,
      hiringRecommendation: recommendation,
      priorityImprovements: missing.slice(0, 5).map((keyword) => ({
        item: `Add credible evidence for ${keyword}.`,
        priority: "High",
      })),
      actionPlan: [
        "Add the most important missing keywords from the job description.",
        "Rewrite weak bullets with action, tool, scope, and measurable result.",
        "Move the strongest role-matching skills near the top.",
        "Add projects or achievements that prove the target requirements.",
      ],
    },
  };
}

import ScoreBar from "./ScoreBar.jsx";

const List = ({ items }) =>
  Array.isArray(items) && items.length ? (
    <ul className="clean-list">
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  ) : (
    <p className="muted small">None identified.</p>
  );

const Field = ({ label, value }) =>
  value ? (
    <p>
      <strong>{label}:</strong> {value}
    </p>
  ) : null;

const Section = ({ n, title, children }) => (
  <section className="report-section card">
    <h2>
      <span className="step-num">{n}</span> {title}
    </h2>
    {children}
  </section>
);

function pillClass(v) {
  const s = String(v || "").toLowerCase();
  if (["yes", "high"].includes(s)) return "pill pill-green";
  if (["medium", "mid"].includes(s)) return "pill pill-amber";
  if (["no", "low"].includes(s)) return "pill pill-red";
  return "pill";
}

export default function ReportView({ report }) {
  if (!report) return null;
  const {
    scores = {},
    executiveSummary = {},
    keywordAnalysis = {},
    skillsGap = {},
    experienceAnalysis = {},
    atsImprovements = {},
    recruiterReview = {},
    interviewPrep = {},
    resumeRewrite = {},
    finalReport = {},
  } = report;

  return (
    <div className="report">
      {/* STEP 1 */}
      <Section n="1" title="ATS Compatibility Scores">
        <div className="scores-grid">
          <ScoreBar label="ATS Score" value={scores.ats} />
          <ScoreBar label="Skills Match" value={scores.skillsMatch} />
          <ScoreBar label="Experience Match" value={scores.experienceMatch} />
          <ScoreBar label="Education Match" value={scores.educationMatch} />
          <ScoreBar
            label="Keyword Optimization"
            value={scores.keywordOptimization}
          />
          <ScoreBar
            label="Overall Hiring Potential"
            value={scores.overallHiringPotential}
          />
        </div>
      </Section>

      {/* STEP 2 */}
      <Section n="2" title="Executive Summary">
        <h4>Strengths</h4>
        <List items={executiveSummary.strengths} />
        <h4>Weaknesses</h4>
        <List items={executiveSummary.weaknesses} />
        <Field
          label="Recruiter's first impression"
          value={executiveSummary.recruiterFirstImpression}
        />
        <Field
          label="Suitability for the role"
          value={executiveSummary.suitabilityForRole}
        />
      </Section>

      {/* STEP 3 */}
      <Section n="3" title="Keyword Analysis">
        {Array.isArray(keywordAnalysis.table) &&
        keywordAnalysis.table.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Required Keyword</th>
                  <th>Found</th>
                  <th>Importance</th>
                  <th>Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {keywordAnalysis.table.map((row, i) => (
                  <tr key={i}>
                    <td>{row.keyword}</td>
                    <td>
                      <span className={pillClass(row.foundInResume)}>
                        {row.foundInResume}
                      </span>
                    </td>
                    <td>
                      <span className={pillClass(row.importance)}>
                        {row.importance}
                      </span>
                    </td>
                    <td>{row.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        <div className="two-col">
          <div>
            <h4>Missing keywords</h4>
            <List items={keywordAnalysis.missingKeywords} />
            <h4>Overused keywords</h4>
            <List items={keywordAnalysis.overusedKeywords} />
          </div>
          <div>
            <h4>Industry keywords missing</h4>
            <List items={keywordAnalysis.industryKeywordsMissing} />
            <h4>Technical skills missing</h4>
            <List items={keywordAnalysis.technicalSkillsMissing} />
            <h4>Soft skills missing</h4>
            <List items={keywordAnalysis.softSkillsMissing} />
          </div>
        </div>
      </Section>

      {/* STEP 4 */}
      <Section n="4" title="Skills Gap Analysis">
        <div className="two-col">
          <div>
            <h4>Matching skills</h4>
            <List items={skillsGap.matchingSkills} />
            <h4>Missing skills</h4>
            <List items={skillsGap.missingSkills} />
          </div>
          <div>
            <h4>Transferable skills</h4>
            <List items={skillsGap.transferableSkills} />
            <h4>Skills to highlight more</h4>
            <List items={skillsGap.skillsToHighlightMore} />
          </div>
        </div>
      </Section>

      {/* STEP 5 */}
      <Section n="5" title="Experience Analysis">
        <Field label="Relevance" value={experienceAnalysis.relevance} />
        <Field
          label="Achievement orientation"
          value={experienceAnalysis.achievementOrientation}
        />
        <Field
          label="Quantifiable impact"
          value={experienceAnalysis.quantifiableImpact}
        />
        <Field
          label="Leadership evidence"
          value={experienceAnalysis.leadershipEvidence}
        />
        <Field
          label="Stakeholder management"
          value={experienceAnalysis.stakeholderManagement}
        />
        <Field
          label="Project experience"
          value={experienceAnalysis.projectExperience}
        />
        <Field
          label="Domain knowledge"
          value={experienceAnalysis.domainKnowledge}
        />
        {Array.isArray(experienceAnalysis.bulletRewrites) &&
          experienceAnalysis.bulletRewrites.length > 0 && (
            <>
              <h4>Weak bullet → stronger rewrite</h4>
              {experienceAnalysis.bulletRewrites.map((b, i) => (
                <div key={i} className="rewrite">
                  <p className="rewrite-before">✗ {b.original}</p>
                  <p className="rewrite-after">✓ {b.improved}</p>
                </div>
              ))}
            </>
          )}
      </Section>

      {/* STEP 6 */}
      <Section n="6" title="ATS Improvement Recommendations">
        <Field label="Format" value={atsImprovements.format} />
        <Field label="Section ordering" value={atsImprovements.sectionOrdering} />
        <Field label="Headline" value={atsImprovements.headline} />
        <Field
          label="Professional summary"
          value={atsImprovements.professionalSummary}
        />
        <Field label="Work experience" value={atsImprovements.workExperience} />
        <Field label="Skills section" value={atsImprovements.skillsSection} />
        <Field label="Certifications" value={atsImprovements.certifications} />
        <Field label="Education" value={atsImprovements.education} />
        <h4>ATS risks</h4>
        <List items={atsImprovements.atsRisks} />
      </Section>

      {/* STEP 7 */}
      <Section n="7" title="Recruiter Review">
        <div className="recruiter-grid">
          <div>
            <span className="muted small">Would shortlist?</span>
            <p>
              <span className={pillClass(recruiterReview.wouldShortlist)}>
                {recruiterReview.wouldShortlist}
              </span>
            </p>
          </div>
          <div>
            <span className="muted small">Interview probability</span>
            <p>
              <strong>{recruiterReview.interviewProbability}%</strong>
            </p>
          </div>
          <div>
            <span className="muted small">Salary level</span>
            <p>
              <strong>{recruiterReview.salaryLevel}</strong>
            </p>
          </div>
        </div>
        <Field label="Biggest concern" value={recruiterReview.biggestConcern} />
        <Field
          label="Strongest selling point"
          value={recruiterReview.strongestSellingPoint}
        />
      </Section>

      {/* STEP 8 */}
      <Section n="8" title="Interview Preparation">
        <h4>Top 10 likely questions</h4>
        <List items={interviewPrep.likelyQuestions} />
        <div className="two-col">
          <div>
            <h4>Top 5 technical questions</h4>
            <List items={interviewPrep.technicalQuestions} />
          </div>
          <div>
            <h4>Top 5 behavioral questions</h4>
            <List items={interviewPrep.behavioralQuestions} />
          </div>
        </div>
        <h4>Areas to prepare</h4>
        <List items={interviewPrep.areasToPrepare} />
      </Section>

      {/* STEP 9 */}
      <Section n="9" title="Resume Rewrite Recommendations">
        <h4>Improved professional summary</h4>
        <p className="rewrite-after">
          {resumeRewrite.improvedProfessionalSummary}
        </p>
        <h4>Improved skills section</h4>
        <List items={resumeRewrite.improvedSkillsSection} />
        <h4>Improved experience bullets</h4>
        <List items={resumeRewrite.improvedExperienceBullets} />
        <h4>Missing sections to add</h4>
        <List items={resumeRewrite.missingSectionsToAdd} />
      </Section>

      {/* STEP 10 */}
      <Section n="10" title="Final Report">
        <ScoreBar
          label="Overall ATS Score"
          value={finalReport.overallAtsScore ?? scores.ats}
        />
        <Field
          label="Hiring recommendation"
          value={finalReport.hiringRecommendation}
        />
        {Array.isArray(finalReport.priorityImprovements) &&
          finalReport.priorityImprovements.length > 0 && (
            <>
              <h4>Priority improvements</h4>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Improvement</th>
                      <th>Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {finalReport.priorityImprovements.map((p, i) => (
                      <tr key={i}>
                        <td>{p.item}</td>
                        <td>
                          <span className={pillClass(p.priority)}>
                            {p.priority}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        <h4>Action plan</h4>
        <List items={finalReport.actionPlan} />
      </Section>
    </div>
  );
}

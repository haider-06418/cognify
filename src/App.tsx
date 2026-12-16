import { useEffect, useMemo, useState } from "react";
import { assignment, demoAnswers, dimensions, questionPlan, students } from "./data";
import type { Dimension, Student } from "./types";

type Route = string;

const Icon = ({ name }: { name: string }) => <span aria-hidden="true" className="icon">{name}</span>;

function navigate(path: Route) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
}

function Score({ value, size = "normal" }: { value: number; size?: "normal" | "hero" }) {
  return <div className={`score score-${size}`}><span>{value}</span><small>/100</small></div>;
}

function Pill({ children, tone = "mint" }: { children: React.ReactNode; tone?: "mint" | "amber" | "slate" }) {
  return <span className={`pill ${tone}`}>{children}</span>;
}

function ProfileBars({ student, compact = false }: { student: Student; compact?: boolean }) {
  return <div className={`profile-bars ${compact ? "compact" : ""}`}>
    {dimensions.map((dimension) => (
      <div className="dimension" key={dimension.key}>
        <div className="dimension-label"><span>{dimension.label}</span><strong>{student.profile[dimension.key]}</strong></div>
        <div className="bar-track"><div className="bar-fill" style={{ width: `${student.profile[dimension.key]}%` }} /></div>
      </div>
    ))}
  </div>;
}

function Header({ selected }: { selected: Student }) {
  return <header className="topbar">
    <button className="brand" aria-label="Cognify home" onClick={() => navigate("/")}><span className="brand-mark">C</span><span>Cognify</span></button>
    <nav aria-label="Primary navigation">
      <button onClick={() => navigate("/demo")}>Demo</button>
      <button onClick={() => navigate("/instructor")}>Instructor</button>
      <button onClick={() => navigate(`/student/${selected.id}/profile`)}>Student view</button>
    </nav>
    <button className="avatar" onClick={() => navigate(`/student/${selected.id}/profile`)} aria-label="Open selected student profile">{selected.initials}</button>
  </header>;
}

function Landing() {
  return <main className="landing">
    <section className="hero">
      <div className="hero-copy">
        <Pill>Assessment for the age of AI</Pill>
        <h1>Your AI can write the answer.<br /><em>Can you explain it?</em></h1>
        <p>Cognify turns AI-assisted assignments into observable evidence of learning—through defense, retrieval, transfer, and reflection.</p>
        <div className="actions">
          <button className="button primary" onClick={() => navigate("/demo")}>Run the demo <Icon name="→" /></button>
          <button className="button ghost" onClick={() => navigate("/instructor")}>Explore instructor view</button>
        </div>
        <p className="microcopy">No AI detection. No surveillance. Just better evidence.</p>
      </div>
      <div className="hero-art" aria-label="Illustration comparing artifact score and demonstrated mastery">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="dot d1" /><div className="dot d2" /><div className="dot d3" />
        <div className="artifact-card floating-card">
          <span className="eyebrow">Artifact performance</span><strong>95</strong><span>Excellent submission</span>
        </div>
        <div className="mastery-card floating-card">
          <span className="eyebrow">Demonstrated mastery</span><strong>42</strong><span>Needs more evidence</span>
        </div>
        <div className="loop-card"><span className="loop-symbol">✦</span><div><b>Cognify Loop™</b><small>Defend · Retrieve · Transfer</small></div></div>
      </div>
    </section>
    <section className="story-strip">
      <div><span className="step-no">01</span><b>Create</b><small>Produce the normal artifact</small></div>
      <div><span className="step-no">02</span><b>Defend</b><small>Explain choices and evidence</small></div>
      <div><span className="step-no">03</span><b>Retrieve</b><small>Reconstruct from memory</small></div>
      <div><span className="step-no">04</span><b>Transfer</b><small>Apply it in a new context</small></div>
      <div><span className="step-no">05</span><b>Reflect</b><small>Surface confidence and gaps</small></div>
    </section>
    <section className="thesis"><span>“</span><p>Don’t detect AI. <strong>Assess the human.</strong></p></section>
  </main>;
}

function Demo({ chooseStudent }: { chooseStudent: (student: Student) => void }) {
  return <main className="page demo-page">
    <div className="eyebrow-row"><Pill>Guided demo</Pill><span>3-minute walkthrough</span></div>
    <h1>Same submission.<br /><em>Different learning.</em></h1>
    <p className="lede">Both students submitted a polished, AI-assisted essay. Cognify looks past the artifact to evidence from the learning process.</p>
    <div className="comparison-grid">
      {students.map((student) => <article className="student-comparison" key={student.id}>
        <div className="person-line"><div className={`person-avatar ${student.id}`}>{student.initials}</div><div><h2>{student.name}</h2><span>{student.descriptor}</span></div></div>
        <div className="comparison-scores"><div><span>Artifact</span><b>{student.profile.artifactScore}</b></div><div className="comparison-arrow">→</div><div className={student.profile.demonstratedMastery < 60 ? "low" : "high"}><span>Mastery</span><b>{student.profile.demonstratedMastery}</b></div></div>
        <div className="mini-gap"><span>Evidence gap</span><strong>+{student.profile.artifactScore - student.profile.demonstratedMastery}</strong><i style={{ width: `${student.profile.artifactScore - student.profile.demonstratedMastery}%` }} /></div>
        <p>“{student.evidence[0]}”</p>
        <button className="button primary full" onClick={() => { chooseStudent(student); navigate("/assignment/polarization"); }}>Walk through {student.name.split(" ")[0]}’s assessment <Icon name="→" /></button>
        <button className="text-button demo-profile-link" onClick={() => { chooseStudent(student); navigate(`/student/${student.id}/profile`); }}>Skip to profile <Icon name="→" /></button>
      </article>)}
    </div>
    <div className="demo-cta"><div><Pill tone="amber">Presenter guide</Pill><h2>Choose a student to begin.</h2><p>Responses and scores are scripted for this prototype. Walk through one student, then switch to the other to reveal the contrast.</p></div><button className="button primary" onClick={() => navigate("/instructor")}>Explore instructor view <Icon name="→" /></button></div>
  </main>;
}

function InstructorDashboard({ chooseStudent }: { chooseStudent: (student: Student) => void }) {
  const avg = Math.round(students.reduce((sum, student) => sum + student.profile.demonstratedMastery, 0) / students.length);
  return <main className="page dashboard-page">
    <div className="page-heading"><div><Pill>Instructor workspace</Pill><h1>Good afternoon, Dr. Patel.</h1><p>{assignment.course}</p></div><button className="button primary" onClick={() => navigate("/instructor/assignments/new")}>Create assignment <Icon name="+" /></button></div>
    <section className="assignment-banner"><div><span className="eyebrow">Active assessment</span><h2>{assignment.title}</h2><p>2 submissions · AI permitted with reflection</p></div><button className="button ghost light" onClick={() => navigate("/instructor/assignment/polarization/analytics")}>View analytics <Icon name="→" /></button></section>
    <section className="metric-grid"><div className="metric"><span>Artifact average</span><b>95</b><small>Strong final work</small></div><div className="metric"><span>Mastery average</span><b>{avg}</b><small>Follow-up evidence</small></div><div className="metric"><span>Average evidence gap</span><b>{Math.round(students.reduce((sum, s) => sum + s.profile.artifactScore - s.profile.demonstratedMastery, 0) / students.length)}</b><small>Artifact − mastery</small></div><div className="metric"><span>Completion</span><b>100%</b><small>2 of 2 students</small></div></section>
    <section className="dashboard-grid">
      <article className="panel"><div className="panel-title"><div><span className="eyebrow">Learning signal</span><h2>Transfer is the weak link</h2></div><Pill tone="amber">Actionable</Pill></div><p className="insight">Students performed well on the submitted artifact, but their scores dropped in unfamiliar contexts.</p><div className="signal-row"><b>50%</b><span>of students scored below 70 on transfer (1 of 2)</span></div><button className="text-button" onClick={() => navigate("/instructor/assignment/polarization/analytics")}>See recommended intervention <Icon name="→" /></button></article>
      <article className="panel concept-panel"><span className="eyebrow">Illustrative concept coverage</span><h2>What to reteach</h2><div className="concept"><span>Causal reasoning</span><i><b style={{ width: "68%" }} /></i><strong>68</strong></div><div className="concept"><span>Alternative explanations</span><i><b style={{ width: "55%" }} /></i><strong>55</strong></div><div className="concept"><span>Novel-context transfer</span><i><b style={{ width: "61%" }} /></i><strong>61</strong></div></article>
    </section>
    <section className="panel roster"><div className="panel-title"><div><span className="eyebrow">Students</span><h2>Submission evidence</h2></div><span className="subdued">Scores are prototype educational rubric signals</span></div><div className="roster-head"><span>Student</span><span>Artifact</span><span>Mastery</span><span>Evidence gap</span><span /></div>{students.map((student) => <div className="roster-row" key={student.id}><div className="person-line"><div className={`person-avatar small ${student.id}`}>{student.initials}</div><div><b>{student.name}</b><small>Assessment complete</small></div></div><strong>{student.profile.artifactScore}</strong><strong className={student.profile.demonstratedMastery < 60 ? "score-low" : "score-high"}>{student.profile.demonstratedMastery}</strong><strong>+{student.profile.artifactScore - student.profile.demonstratedMastery}</strong><button className="text-button" onClick={() => { chooseStudent(student); navigate(`/student/${student.id}/profile`); }}>Review <Icon name="→" /></button></div>)}</section>
  </main>;
}

function Assignment({ student }: { student: Student }) {
  const [submitted, setSubmitted] = useState(false);
  const artifact = student.artifact;
  return <main className="page student-flow"><div className="flow-crumb"><span>Assignment</span><i>·</i><span>Step 1 of 5</span></div><div className="split-flow"><section><Pill>AI permitted with disclosure</Pill><h1>{assignment.title}</h1><p className="lede">{assignment.prompt}</p><h3>Learning objectives</h3><ul className="objectives">{assignment.objectives.map((objective) => <li key={objective}><Icon name="✓" />{objective}</li>)}</ul><div className="notice"><Icon name="✦" /><p>After you submit, Cognify will ask a short set of questions about your work. This is a conversation, not an interrogation.</p></div></section><section className="submission-card"><span className="eyebrow">Scripted demo · {student.name}</span><h2>Submitted artifact</h2><textarea value={artifact} readOnly aria-label="Submitted assignment response" /><label className="disclosure"><input type="checkbox" defaultChecked /> <span>I used generative AI and reviewed its output.</span></label><button className="button primary full" onClick={() => { setSubmitted(true); window.setTimeout(() => navigate("/assessment/polarization/defense"), 550); }}>{submitted ? "Preparing your defense…" : "Submit & begin assessment"} <Icon name="→" /></button><p className="privacy">This guided example uses prewritten responses and illustrative scores.</p></section></div></main>;
}

const phaseMeta = {
  defense: { title: "Socratic Defense™", subtitle: "Explain the thinking behind your work.", dimension: "reasoning" as Dimension, step: "2" },
  retrieval: { title: "Retrieval", subtitle: "Set the artifact aside. Reconstruct what you know from memory.", dimension: "retrieval" as Dimension, step: "3" },
  transfer: { title: "Transfer", subtitle: "Apply the same concept in a genuinely new context.", dimension: "transfer" as Dimension, step: "4" },
  reflection: { title: "Reflection", subtitle: "Make your learning process visible to yourself.", dimension: "metacognition" as Dimension, step: "5" },
};

function AssessmentPhase({ phase, selected }: { phase: keyof typeof phaseMeta; selected: Student }) {
  const questions = questionPlan.filter((q) => q.phase === phase);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const question = questions[index];
  const answer = demoAnswers[selected.id][questionPlan.indexOf(question)];
  const next: Record<keyof typeof phaseMeta, string> = { defense: "/assessment/polarization/retrieval", retrieval: "/assessment/polarization/transfer", transfer: "/assessment/polarization/reflection", reflection: `/student/${selected.id}/profile` };
  const evidence = phase === "transfer" ? selected.evidence[2] : phase === "retrieval" ? selected.evidence[1] : phase === "defense" ? selected.evidence[0] : selected.profile.strengths[0];
  function advance() { if (index + 1 < questions.length) { setIndex(index + 1); setRevealed(false); } else navigate(next[phase]); }
  return <main className="page assessment-page"><div className="assessment-header"><button className="brand mini" onClick={() => navigate("/")}><span className="brand-mark">C</span> Cognify</button><span>Scripted walkthrough · {selected.name}</span><button className="quiet-button" onClick={() => navigate("/demo")}>Exit demo</button></div><div className="progress-line"><i style={{ width: `${Number(phaseMeta[phase].step) * 20}%` }} /></div><section className="assessment-shell"><div className="phase-label"><Pill>{phaseMeta[phase].title}</Pill><span>Step {phaseMeta[phase].step} of 5 · Scripted example</span></div><h1>{phaseMeta[phase].subtitle}</h1><div className="question-progress">Question {index + 1} of {questions.length}</div><article className="question-card"><span className="question-icon">✦</span><p>{question.prompt}</p><div className="concept-tags">{question.concepts.map((concept) => <span key={concept}>{concept}</span>)}</div></article><div className="demo-answer"><span className="eyebrow">{selected.name}’s example response</span><p>{answer}</p></div>{revealed && <article className="demo-evidence"><span className="eyebrow">Illustrative phase summary</span><p>{evidence}</p><small>Prewritten example; the profile summarizes the complete seeded assessment.</small></article>}<div className="answer-footer"><span>Responses are prewritten for the guided demo.</span><button className="button primary" onClick={() => revealed ? advance() : setRevealed(true)}>{!revealed ? "Reveal evidence" : index + 1 < questions.length ? "Next question" : phase === "reflection" ? "See profile" : "Continue to " + (phase === "defense" ? "retrieval" : phase === "retrieval" ? "transfer" : "reflection")} <Icon name="→" /></button></div></section></main>;
}

function StudentProfile({ student, chooseStudent }: { student: Student; chooseStudent: (student: Student) => void }) {
  const gap = student.profile.artifactScore - student.profile.demonstratedMastery;
  return <main className="page profile-page"><div className="profile-top"><div className="person-line"><div className={`person-avatar large ${student.id}`}>{student.initials}</div><div><Pill>Assessment complete</Pill><h1>{student.name.split(" ")[0]}’s Cognitive Fingerprint™</h1><p>{assignment.title}</p></div></div><div className="actions"><button className="button ghost" onClick={() => { const other = students.find((s) => s.id !== student.id)!; chooseStudent(other); navigate(`/student/${other.id}/profile`); }}>Compare with {student.id === "alex" ? "Morgan" : "Alex"} <Icon name="→" /></button><button className="button ghost" onClick={() => navigate("/instructor")}>Instructor view <Icon name="→" /></button></div></div><section className="mastery-hero"><div><span className="eyebrow">Demonstrated Mastery</span><Score value={student.profile.demonstratedMastery} size="hero" /><p>Evidence from explanation, retrieval, transfer, and reflection—not a judgement of intelligence or AI use.</p></div><div className="score-compare"><div><span>Artifact Performance</span><b>{student.profile.artifactScore}</b><small>Polished final work</small></div><div className="evidence-gap"><span>Evidence Gap</span><b>+{gap}</b><small>Artifact − follow-up evidence</small></div></div></section><section className="profile-grid"><article className="panel fingerprint"><div className="panel-title"><div><span className="eyebrow">Your evidence profile</span><h2>Six task-specific signals</h2></div><Pill tone="slate">Prototype rubric</Pill></div><ProfileBars student={student} /><p className="formula">Mastery = 20% understanding + 20% reasoning + 20% retrieval + 20% transfer + 10% metacognition + 10% AI evaluation</p></article><article className="panel next-step"><span className="eyebrow">Next best practice</span><h2>{student.profile.demonstratedMastery < 60 ? "Practice transfer, not polish." : "Keep testing your assumptions."}</h2><p>{student.profile.demonstratedMastery < 60 ? "Take one concept from this essay and explain how it changes in two unfamiliar media environments. Name what stays true and what you would revise." : "Compare your causal claim with a competing explanation and identify the evidence that would distinguish them."}</p><button className="button secondary" onClick={() => navigate("/assignment/polarization")}>Replay assessment <Icon name="→" /></button></article></section><section className="demo-answer profile-response"><span className="eyebrow">Transfer response · {student.name}</span><p>“{demoAnswers[student.id][5]}”</p><strong>Evidence: {student.evidence[2]}</strong><p>Transfer signal: {student.profile.transfer}/100</p></section><section className="evidence-section"><div><span className="eyebrow">Behind the numbers</span><h2>Evidence, not a verdict</h2><p>Every score is grounded in what was demonstrated in the follow-up tasks.</p></div><div className="evidence-list">{student.evidence.map((evidence, index) => <article key={evidence}><span>0{index + 1}</span><p>{evidence}</p></article>)}</div></section><section className="strength-gap-grid"><article><span className="eyebrow">What you demonstrated</span>{student.profile.strengths.map((item) => <p key={item}><Icon name="✓" />{item}</p>)}</article><article><span className="eyebrow">Learning opportunities</span>{student.profile.gaps.map((item) => <p key={item}><Icon name="→" />{item}</p>)}</article><article><span className="eyebrow">Confidence calibration</span><b className="calibration">{student.profile.confidenceCalibration}%</b><p>Your confidence was {student.profile.confidenceCalibration >= 70 ? "well aligned" : "not yet well aligned"} with the evidence you demonstrated.</p></article></section></main>;
}

function Analytics() {
  const averageByDimension = dimensions.map((dimension) => Math.round(students.reduce((sum, student) => sum + student.profile[dimension.key], 0) / students.length));
  return <main className="page analytics-page"><div className="page-heading"><div><Pill>Instructor analytics</Pill><h1>Evidence beyond the artifact.</h1><p>{assignment.title}</p></div><button className="button ghost" onClick={() => navigate("/instructor")}>Back to dashboard</button></div><section className="analytics-hero"><div><span className="eyebrow">Class insight</span><h2>Students can produce strong work, but struggle to carry the concept into a changed context.</h2><p>Average artifact performance is 95. Follow-up evidence is uneven: transfer is the lowest task-specific dimension.</p><a className="button secondary" href="#practice-activity">View practice activity <Icon name="→" /></a></div><div className="big-stat"><strong>50%</strong><span>below 70 on<br />transfer (1 of 2)</span></div></section><section className="panel analytics-bars"><div className="panel-title"><div><span className="eyebrow">Dimension averages</span><h2>Where the class has evidence</h2></div></div>{dimensions.map((dimension, index) => <div className="analytic-dimension" key={dimension.key}><span>{dimension.label}</span><i><b style={{ width: `${averageByDimension[index]}%` }} /></i><strong>{averageByDimension[index]}</strong></div>)}</section><section className="recommendation" id="practice-activity"><span className="spark">✦</span><div><span className="eyebrow">Recommended intervention</span><h2>Use two unfamiliar cases before the next assignment.</h2><p>Ask students to apply the causal framework to different media systems, then compare which assumptions carry over. Case 1: a private group sharing posts without a ranking feed. Case 2: a public platform ranking local news by engagement. For each, identify the mechanism, a competing explanation, and evidence that could distinguish them.</p></div></section></main>;
}

function NewAssignment() {
  const [published, setPublished] = useState(false);
  return <main className="page new-assignment"><div className="page-heading"><div><Pill>Instructor workspace</Pill><h1>Create an assessment-ready assignment.</h1><p>Explore how an instructor could define learning goals. This form is a visual preview.</p></div></div><form className="assignment-form" onSubmit={(event) => { event.preventDefault(); setPublished(true); }}><label>Assignment title<input defaultValue={assignment.title} /></label><label>Assignment prompt<textarea defaultValue={assignment.prompt} /></label><fieldset><legend>Learning objectives</legend>{assignment.objectives.map((objective, index) => <label className="objective-input" key={objective}><span>{index + 1}</span><input defaultValue={objective} /></label>)}</fieldset><fieldset><legend>AI policy</legend><div className="policy-options"><label><input type="radio" name="policy" /> Restricted</label><label><input type="radio" name="policy" defaultChecked /> Allowed with disclosure</label><label><input type="radio" name="policy" /> Allowed</label></div></fieldset><button className="button primary" type="submit">{published ? "Preview ready" : "Preview assignment"} <Icon name="→" /></button>{published && <p className="success-message">Preview only: assignments are not saved or published in this prototype.</p>}</form></main>;
}

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);
  const [selected, setSelected] = useState(students[0]);
  useEffect(() => { const listener = () => setRoute(window.location.pathname); window.addEventListener("popstate", listener); return () => window.removeEventListener("popstate", listener); }, []);
  const selectedFromRoute = useMemo(() => students.find((student) => route.includes(student.id)) ?? selected, [route, selected]);
  let content: React.ReactNode;
  if (route === "/") content = <Landing />;
  else if (route === "/demo") content = <Demo chooseStudent={setSelected} />;
  else if (route === "/instructor") content = <InstructorDashboard chooseStudent={setSelected} />;
  else if (route === "/instructor/assignments/new") content = <NewAssignment />;
  else if (route.includes("/analytics")) content = <Analytics />;
  else if (route.includes("/assignment/")) content = <Assignment student={selected} />;
  else if (route.includes("/assessment/") && route.endsWith("/defense")) content = <AssessmentPhase key="defense" phase="defense" selected={selected} />;
  else if (route.includes("/assessment/") && route.endsWith("/retrieval")) content = <AssessmentPhase key="retrieval" phase="retrieval" selected={selected} />;
  else if (route.includes("/assessment/") && route.endsWith("/transfer")) content = <AssessmentPhase key="transfer" phase="transfer" selected={selected} />;
  else if (route.includes("/assessment/") && route.endsWith("/reflection")) content = <AssessmentPhase key="reflection" phase="reflection" selected={selected} />;
  else if (route.includes("/student/")) content = <StudentProfile student={selectedFromRoute} chooseStudent={setSelected} />;
  else content = <Landing />;
  return <>{!route.includes("/assessment/") && <Header selected={selectedFromRoute} />}{content}</>;
}

// Careers.jsx

import React, { useState } from "react";
import "../styles/Careers.css";

const allJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    dept: "Engineering",
    location: "Noida",
    type: "Full Time",
    exp: "1–3 yrs",
    desc: "Build modern, responsive UIs using React.js. Work closely with design and backend teams to ship fast, beautiful product features.",
    tags: ["React", "CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "Backend Developer",
    dept: "Engineering",
    location: "Noida",
    type: "Full Time",
    exp: "2–4 yrs",
    desc: "Design and build scalable REST APIs and microservices. Work with Node.js, databases, and cloud infrastructure.",
    tags: ["Node.js", "MongoDB", "AWS"],
  },
  {
    id: 3,
    title: "Academic Counsellor",
    dept: "Counselling",
    location: "Delhi / Remote",
    type: "Full Time",
    exp: "0–2 yrs",
    desc: "Guide students through college admissions, career choices, course selection, and exam preparation with empathy and expertise.",
    tags: ["Communication", "Education", "CRM"],
  },
  {
    id: 4,
    title: "Study Abroad Advisor",
    dept: "Counselling",
    location: "Noida / Bangalore",
    type: "Full Time",
    exp: "1–3 yrs",
    desc: "Help students apply to universities in the USA, UK, Canada and Australia. Assist with SOP, LOR, visa prep and financial counselling.",
    tags: ["Study Abroad", "SOP/LOR", "Visa"],
  },
  {
    id: 5,
    title: "Content Writer",
    dept: "Content",
    location: "Remote",
    type: "Full Time",
    exp: "0–2 yrs",
    desc: "Write SEO-driven blogs, college pages, exam guides and student-focused editorial content. Passion for education is a must.",
    tags: ["SEO", "Research", "MS Word"],
  },
  {
    id: 6,
    title: "SEO Specialist",
    dept: "Marketing",
    location: "Noida",
    type: "Full Time",
    exp: "2–5 yrs",
    desc: "Own organic growth for Skill Hub. Drive keyword strategy, on-page optimisation, link building and technical SEO audits.",
    tags: ["SEO", "Analytics", "Ahrefs"],
  },
  {
    id: 7,
    title: "UI/UX Designer",
    dept: "Design",
    location: "Noida / Remote",
    type: "Full Time",
    exp: "2–4 yrs",
    desc: "Design intuitive user experiences for web and mobile. Own the design system, run usability tests and collaborate with engineers.",
    tags: ["Figma", "Prototyping", "User Research"],
  },
  {
    id: 8,
    title: "Data Analyst",
    dept: "Engineering",
    location: "Noida",
    type: "Full Time",
    exp: "1–3 yrs",
    desc: "Analyse user behaviour, funnel metrics and business KPIs. Build dashboards and deliver actionable insights to product teams.",
    tags: ["SQL", "Python", "Tableau"],
  },
  {
    id: 9,
    title: "Campus Ambassador",
    dept: "Marketing",
    location: "Pan India",
    type: "Part Time",
    exp: "Fresher",
    desc: "Be the face of Skill Hub at your college. Run events, onboard students and spread the word about our tools and counselling services.",
    tags: ["Networking", "Events", "Social Media"],
  },
];

const depts = ["All", "Engineering", "Counselling", "Content", "Marketing", "Design"];

const perks = [
  { icon: "🏥", title: "Health Insurance",  desc: "Medical, dental & vision coverage for you and your family." },
  { icon: "📚", title: "Learning Budget",   desc: "₹30,000/year for courses, books and conferences." },
  { icon: "🏠", title: "Remote Friendly",   desc: "Flexible work-from-home options across multiple roles." },
  { icon: "⏰", title: "Flexible Hours",    desc: "Own your schedule. Outcomes matter more than clock-in times." },
  { icon: "🚀", title: "Fast Growth",       desc: "Clear career ladders and frequent performance reviews." },
  { icon: "🎉", title: "Team Events",       desc: "Quarterly offsites, hackathons and celebrations." },
];

/* ─── blank form state ─── */
const blankForm = {
  name: "",
  email: "",
  phone: "",
  experience: "",
  coverLetter: "",
  resume: null,
};

export default function Careers() {
  const [activeDept, setActiveDept] = useState("All");
  const [search,     setSearch]     = useState("");

  /* modal state */
  const [selectedJob, setSelectedJob] = useState(null);   // which job
  const [form,        setForm]        = useState(blankForm);
  const [submitted,   setSubmitted]   = useState(false);

  const filtered = allJobs.filter((j) => {
    const matchDept   = activeDept === "All" || j.dept === activeDept;
    const matchSearch =
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.dept.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchSearch;
  });

  /* open modal */
  const openModal = (job) => {
    setSelectedJob(job);
    setForm(blankForm);
    setSubmitted(false);
    document.body.style.overflow = "hidden";
  };

  /* close modal */
  const closeModal = () => {
    setSelectedJob(null);
    setSubmitted(false);
    document.body.style.overflow = "";
  };

  /* form field change */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  /* submit */
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="career-page">

      {/* ── HERO ── */}
      <div className="career-hero">
        <span className="career-badge">We're Hiring</span>
        <h1>Build the Future of<br />Education with Us</h1>
        <p>
          Join the Skill Hub team — a passionate group helping
          10M+ students find the right college, course and career.
        </p>
        <div className="hero-stats">
          <div className="hstat"><span>500+</span>Team Members</div>
          <div className="hstat-div" />
          <div className="hstat"><span>16</span>Countries Served</div>
          <div className="hstat-div" />
          <div className="hstat"><span>10M+</span>Students Impacted</div>
          <div className="hstat-div" />
          <div className="hstat"><span>1995</span>Founded</div>
        </div>
      </div>

      {/* ── PERKS ── */}
      <div className="perks-section">
        <div className="section-label">WHY JOIN US</div>
        <h2>Life at Skill Hub</h2>
        <p className="section-sub">
          We believe great work happens when people feel empowered, supported and inspired.
        </p>
        <div className="perks-grid">
          {perks.map((p, i) => (
            <div className="perk-card" key={i}>
              <span className="perk-icon">{p.icon}</span>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── JOBS ── */}
      <div className="jobs-section">
        <div className="section-label">OPEN POSITIONS</div>
        <h2>Find Your Role</h2>

        <div className="jobs-controls">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by role or department..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="dept-filters">
            {depts.map((d) => (
              <button
                key={d}
                className={`dept-btn ${activeDept === d ? "active" : ""}`}
                onClick={() => setActiveDept(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="no-jobs">No roles found. Try a different filter.</div>
        ) : (
          <div className="jobs-grid">
            {filtered.map((job) => (
              <div className="job-card" key={job.id}>
                <div className="job-card-top">
                  <div>
                    <span className="job-dept">{job.dept}</span>
                    <h3>{job.title}</h3>
                  </div>
                  <span className={`job-type ${job.type === "Part Time" ? "part" : ""}`}>
                    {job.type}
                  </span>
                </div>

                <div className="job-meta">
                  <span>📍 {job.location}</span>
                  <span>⏳ {job.exp}</span>
                </div>

                <p className="job-desc">{job.desc}</p>

                <div className="job-tags">
                  {job.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                {/* ── Apply Now button ── */}
                <button
                  className="apply-btn"
                  onClick={() => openModal(job)}
                >
                  Apply Now →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── CTA BANNER ── */}
      <div className="career-cta">
        <h2>Don't see the right role?</h2>
        <p>Send us your resume and we'll reach out when something fits.</p>
        <a href="mailto:contact@skillhub.com" className="cta-btn">
          Drop Your Resume →
        </a>
      </div>

      {/* ══════════════════════════════
          APPLICATION MODAL
      ══════════════════════════════ */}
      {selectedJob && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >

            {/* close button */}
            <button className="modal-close" onClick={closeModal}>✕</button>

            {submitted ? (
              /* ── SUCCESS STATE ── */
              <div className="modal-success">
                <div className="success-icon">✅</div>
                <h2>Application Submitted!</h2>
                <p>
                  Thanks for applying for{" "}
                  <strong>{selectedJob.title}</strong>. We'll review
                  your application and get back to you soon.
                </p>
                <button className="apply-btn" onClick={closeModal}>
                  Close
                </button>
              </div>
            ) : (
              /* ── FORM STATE ── */
              <>
                {/* modal header */}
                <div className="modal-header">
                  <span className="modal-dept">{selectedJob.dept}</span>
                  <h2>{selectedJob.title}</h2>
                  <div className="modal-meta">
                    <span>📍 {selectedJob.location}</span>
                    <span>⏳ {selectedJob.exp}</span>
                    <span
                      className={`job-type ${
                        selectedJob.type === "Part Time" ? "part" : ""
                      }`}
                    >
                      {selectedJob.type}
                    </span>
                  </div>
                </div>

                {/* form */}
                <form className="apply-form" onSubmit={handleSubmit}>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name <span>*</span></label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Rahul Sharma"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address <span>*</span></label>
                      <input
                        type="email"
                        name="email"
                        placeholder="rahul@email.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone Number <span>*</span></label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Years of Experience <span>*</span></label>
                      <select
                        name="experience"
                        value={form.experience}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select experience</option>
                        <option value="Fresher">Fresher</option>
                        <option value="0–1 yr">0–1 yr</option>
                        <option value="1–3 yrs">1–3 yrs</option>
                        <option value="3–5 yrs">3–5 yrs</option>
                        <option value="5+ yrs">5+ yrs</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Upload Resume <span>*</span></label>
                    <div className="file-upload-box">
                      <input
                        type="file"
                        name="resume"
                        id="resume"
                        accept=".pdf,.doc,.docx"
                        onChange={handleChange}
                        required
                      />
                      <label htmlFor="resume" className="file-label">
                        {form.resume
                          ? `📄 ${form.resume.name}`
                          : "📎 Click to upload PDF or DOC"}
                      </label>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Cover Letter <span className="optional">(Optional)</span></label>
                    <textarea
                      name="coverLetter"
                      rows={4}
                      placeholder="Tell us why you're a great fit for this role..."
                      value={form.coverLetter}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="apply-btn submit-btn">
                    Submit Application →
                  </button>

                </form>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

import React, { useState, useEffect } from "react";
import "../styles/ApplyPage.css";

/* ─── College data ─── */
const COLLEGES = [
  { rank: 1,  name: "IIT Madras",                     loc: "Chennai, Tamil Nadu",         type: "Government" },
  { rank: 2,  name: "IIT Delhi",                      loc: "New Delhi, Delhi",            type: "Government" },
  { rank: 3,  name: "IIT Bombay",                     loc: "Mumbai, Maharashtra",         type: "Government" },
  { rank: 4,  name: "IIT Kanpur",                     loc: "Kanpur, Uttar Pradesh",       type: "Government" },
  { rank: 5,  name: "IIT Kharagpur",                  loc: "Kharagpur, West Bengal",      type: "Government" },
  { rank: 6,  name: "IIT Roorkee",                    loc: "Roorkee, Uttarakhand",        type: "Government" },
  { rank: 7,  name: "IIT Guwahati",                   loc: "Guwahati, Assam",             type: "Government" },
  { rank: 8,  name: "IIT Hyderabad",                  loc: "Sangareddy, Telangana",       type: "Government" },
  { rank: 9,  name: "NIT Trichy",                     loc: "Tiruchirappalli, Tamil Nadu",  type: "Government" },
  { rank: 10, name: "IIT (ISM) Dhanbad",              loc: "Dhanbad, Jharkhand",          type: "Government" },
  { rank: 11, name: "Jadavpur University",             loc: "Kolkata, West Bengal",        type: "Government" },
  { rank: 12, name: "BITS Pilani",                     loc: "Pilani, Rajasthan",           type: "Deemed"     },
  { rank: 13, name: "VIT Vellore",                     loc: "Vellore, Tamil Nadu",         type: "Private"    },
  { rank: 14, name: "PSG College of Technology",       loc: "Coimbatore, Tamil Nadu",      type: "Private"    },
  { rank: 15, name: "Thapar Institute of Engineering", loc: "Patiala, Punjab",             type: "Deemed"     },
  { rank: 16, name: "NIT Warangal",                    loc: "Warangal, Telangana",         type: "Government" },
  { rank: 17, name: "NIT Surathkal",                   loc: "Mangalore, Karnataka",        type: "Government" },
  { rank: 18, name: "IIT Indore",                      loc: "Indore, Madhya Pradesh",      type: "Government" },
  { rank: 19, name: "DTU Delhi",                       loc: "New Delhi, Delhi",            type: "Government" },
  { rank: 20, name: "IIIT Hyderabad",                  loc: "Hyderabad, Telangana",        type: "Deemed"     },
];

/* Default fallback — pehla college use hoga agar kuch nahi mila */
const DEFAULT_COLLEGE = COLLEGES[0];

const COURSES = [
  "BCA", "MCA", "B.Tech CSE", "B.Tech AI & ML",
  "BBA", "MBA", "Digital Marketing", "Web Development",
  "UI/UX Design", "Data Science",
];

const STATES = [
  "Punjab", "Haryana", "Himachal Pradesh", "Delhi",
  "Uttar Pradesh", "Rajasthan", "Maharashtra", "Tamil Nadu",
  "Karnataka", "Telangana", "West Bengal",
];

const RECRUITERS = [
  "Google", "Microsoft", "Amazon", "Infosys", "Wipro",
  "TCS", "IBM", "Accenture", "Deloitte", "Cognizant",
  "Adobe", "Oracle", "Flipkart", "Paytm", "Swiggy",
];

const STATS = [
  { num: "2,200+", label: "Dream Companies Visited" },
  { num: "60 LPA", label: "Highest Package" },
  { num: "100+",   label: "Visiting Faculties" },
  { num: "5500+",  label: "International Students" },
];

const FEATURES = [
  { icon: "📋", title: "Industry Advisory Board",      desc: "Curriculum developed with top industry experts and leaders." },
  { icon: "🌐", title: "Global Learning Facilities",   desc: "International exposure with world-class modern infrastructure." },
  { icon: "🚀", title: "Startup & Entrepreneurship",   desc: "Top-ranked ecosystem for innovators and founders." },
  { icon: "💰", title: "Milestone Placement Records",  desc: "Students placed at Fortune 500 MNCs every year." },
  { icon: "🏢", title: "500+ On-campus Internships",   desc: "Paid internship opportunities right on campus." },
];

const POPULAR_COURSES = [
  { icon: "💻", title: "BCA",               desc: "Programming, databases, software development and modern technologies." },
  { icon: "⚙️", title: "B.Tech CSE",        desc: "Strong technical skills in computer science and software engineering." },
  { icon: "📈", title: "MBA",               desc: "Leadership, management and business strategy skills." },
  { icon: "📣", title: "Digital Marketing",  desc: "SEO, Meta Ads, Google Ads and social media marketing." },
  { icon: "🤖", title: "B.Tech AI & ML",    desc: "Artificial intelligence, machine learning and data science." },
  { icon: "🎨", title: "UI/UX Designing",   desc: "User interface design, Figma, wireframing and prototyping." },
];

const REVIEWS = [
  { text: "Amazing faculty and placement support. Best decision of my life. Highly recommended to all students.", name: "Arjun Sharma", course: "B.Tech CSE", init: "A" },
  { text: "Best learning environment with modern infrastructure. The trainers are highly experienced professionals.", name: "Simran Kaur",  course: "MCA",       init: "S" },
  { text: "Great campus life and practical exposure. Got placed at a top MNC within 3 months of completing my course.", name: "Aman Verma",  course: "BCA",       init: "A" },
];

const FAQS = [
  { q: "What is the admission process?",     a: "Fill the online form and our counselor will contact you to guide you through the next steps." },
  { q: "Do you provide placements?",          a: "Yes, placement assistance is provided for all eligible students with interview preparation support." },
  { q: "Are scholarships available?",         a: "Yes, merit based scholarships up to 100% are available for deserving students." },
  { q: "What documents are required?",        a: "10th/12th marksheet, ID proof, passport size photo and any relevant certificates." },
  { q: "Is there hostel facility available?", a: "Yes, separate hostel facilities are available for boys and girls on campus." },
];

/* ─── FAQ Item ─── */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`ap-faq-item${open ? " ap-faq-item--open" : ""}`}>
      <button className="ap-faq-q" onClick={() => setOpen(!open)}>
        <span className="ap-faq-badge">Q</span>
        {q}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          className={`ap-faq-arrow${open ? " ap-faq-arrow--open" : ""}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && <p className="ap-faq-a">{a}</p>}
    </div>
  );
}

/* ─── MAIN COMPONENT ─── */
export default function ApplyPage() {

  /* ── College state — default: pehla college (IIT Madras) ── */
  const [collegeName, setCollegeName] = useState(DEFAULT_COLLEGE.name);
  const [collegeLoc,  setCollegeLoc]  = useState(DEFAULT_COLLEGE.loc);

  useEffect(() => {
    // 1. URL param check: /apply?college=3  (rank number)
    const params    = new URLSearchParams(window.location.search);
    const rankParam = params.get("college");

    if (rankParam) {
      const found = COLLEGES.find(c => c.rank === Number(rankParam));
      if (found) {
        setCollegeName(found.name);
        setCollegeLoc(found.loc);
        return;
      }
    }

    // 2. sessionStorage fallback (set by CoursePage when "Apply Now" clicked)
    const stored = sessionStorage.getItem("selectedCollege");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Validate against our COLLEGES list
        const matched = COLLEGES.find(
          c => c.name === parsed.name || c.rank === parsed.rank
        );
        if (matched) {
          setCollegeName(matched.name);
          setCollegeLoc(matched.loc);
          return;
        }
        // If not matched but has name/loc fields, still use them
        if (parsed.name) setCollegeName(parsed.name);
        if (parsed.loc)  setCollegeLoc(parsed.loc);
      } catch (_) {}
    }
    // 3. No param, no storage → DEFAULT_COLLEGE remains set (IIT Madras)
  }, []);

  /* ─── Form state ─── */
  const [form, setForm] = useState({
    name: "", email: "", phone: "", course: "", state: "", qual: "", query: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  /* Abbreviation for the visual badge */
  const abbr = collegeName.split(" ").map(w => w[0]).join("").slice(0, 4);

  return (
    <div className="ap-page">

      {/* ══════════ NAVBAR ══════════ */}
      <nav className="ap-navbar">
        <div className="ap-logo">
          <div className="ap-logo-dot" />
          <div className="ap-logo-text">
            {collegeName}
            <span>{collegeLoc}</span>
          </div>
        </div>

        <div className="ap-nav-badges">
          <span className="ap-badge ap-badge--gold">NAAC A++</span>
          <span className="ap-badge ap-badge--blue">UGC Approved</span>
          <span className="ap-badge ap-badge--green">NIRF Ranked</span>
          <span className="ap-badge ap-badge--gray">AICTE</span>
        </div>

        <div className="ap-nav-actions">
          <a href="tel:+918054708909" className="ap-btn-talk">📞 Talk to Expert</a>
          <a href="#apply-now"        className="ap-btn-apply-nav">Apply Now →</a>
        </div>
      </nav>

      {/* ══════════ HERO ══════════ */}
      <section className="ap-hero" id="apply-now">

        {/* LEFT */}
        <div className="ap-hero-left">
          <span className="ap-hero-pill">🎓 Admissions Open 2026</span>

          <h1 className="ap-hero-title">
            Start Your Journey at<br />
            <span className="ap-hero-college-name">{collegeName}</span>
          </h1>

          <p className="ap-hero-sub">
            Get admission in industry-oriented programs with practical learning,
            expert faculty, modern labs and strong placement support.
            Build a successful future with quality education.
          </p>

          <div className="ap-feature-grid">
            {[
              { icon: "🎓", title: "Expert Faculty",         desc: "Learn from experienced trainers and industry professionals." },
              { icon: "💼", title: "Placement Support",      desc: "Career guidance, interview prep and placement assistance." },
              { icon: "🏆", title: "Industry Certification", desc: "Earn certificates recognized by top companies." },
              { icon: "📚", title: "Modern Learning",        desc: "Practical environment with updated curriculum." },
            ].map(f => (
              <div className="ap-feature-card" key={f.title}>
                <div className="ap-feature-icon">{f.icon}</div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="ap-hero-stats">
            {[
              { num: "5000+", label: "Students Enrolled" },
              { num: "120+",  label: "Expert Trainers"   },
              { num: "95%",   label: "Placement Support" },
            ].map(s => (
              <div className="ap-hero-stat" key={s.label}>
                <span className="ap-hero-stat-num">{s.num}</span>
                <span className="ap-hero-stat-lbl">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — FORM */}
        <div className="ap-form-box" id="form-box">
          {submitted ? (
            <div className="ap-success">
              <div className="ap-success-icon">✅</div>
              <h3>Application Submitted!</h3>
              <p>Our admission counselor will contact you shortly for <strong>{collegeName}</strong>.</p>
              <button className="ap-success-reset" onClick={() => setSubmitted(false)}>Submit Another</button>
            </div>
          ) : (
            <>
              <div className="ap-form-top">
                <h2>Apply for Admission</h2>
                <p>Applying to <strong>{collegeName}</strong> — fill the form and our counselor will contact you shortly.</p>
              </div>

              <form className="ap-form" onSubmit={handleSubmit}>
                <div className="ap-form-row">
                  <input name="name"  type="text" placeholder="Full Name *"    value={form.name}  onChange={handleChange} required />
                  <input name="phone" type="tel"  placeholder="Phone Number *" value={form.phone} onChange={handleChange} required />
                </div>
                <input name="email" type="email" placeholder="Email Address *" value={form.email} onChange={handleChange} required />

                <select name="course" value={form.course} onChange={handleChange} required>
                  <option value="">Select Course *</option>
                  {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                <div className="ap-form-row">
                  <select name="state" value={form.state} onChange={handleChange} required>
                    <option value="">Select State *</option>
                    {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>

                  <select name="qual" value={form.qual} onChange={handleChange} required>
                    <option value="">Qualification *</option>
                    {["10th", "12th", "Diploma", "Graduation"].map(q => (
                      <option key={q} value={q}>{q}</option>
                    ))}
                  </select>
                </div>

                <textarea name="query" rows="3" placeholder="Write Your Query (Optional)..."
                  value={form.query} onChange={handleChange} />

                <button type="submit" className="ap-submit-btn">
                  Submit Application →
                </button>
              </form>

              <div className="ap-contact-strip">
                <span>📞 +91 8054708909</span>
                <span>✉️ admissions@eduportal.in</span>
                <span>📍 {collegeLoc}</span>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ══════════ BRANDS MARQUEE ══════════ */}
      <div className="ap-brands-strip">
        <p className="ap-brands-label">From Campus to the Corporate World</p>
        <div className="ap-marquee-outer">
          <div className="ap-marquee-track">
            {[...RECRUITERS, ...RECRUITERS, ...RECRUITERS].map((b, i) => (
              <div className="ap-brand-item" key={i}>{b}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════ STATS ROW ══════════ */}
      <div className="ap-stats-row">
        {STATS.map(s => (
          <div className="ap-stats-item" key={s.label}>
            <span className="ap-stats-num">{s.num}</span>
            <span className="ap-stats-lbl">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ══════════ ABOUT ══════════ */}
      <section className="ap-about">
        <div className="ap-about-visual">
          <div className="ap-about-badge-ring">
            <span className="ap-about-college-abbr">{abbr}</span>
          </div>
        </div>
        <div className="ap-about-content">
          <span className="ap-section-label">ABOUT THE INSTITUTION</span>
          <h2>
            Beyond Securing Your Future,<br />
            <span>{collegeName} — A Unique Experience</span>
          </h2>
          <p>
            A multidisciplinary destination of learning and innovation, propelling quality in
            higher education through extensive research, global campus diversity and a unique
            learning exposure — one of India's premier institutions.
          </p>
          <div className="ap-feature-list">
            {FEATURES.map(f => (
              <div className="ap-feature-row" key={f.title}>
                <span className="ap-feature-row-icon">{f.icon}</span>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ POPULAR COURSES ══════════ */}
      <section className="ap-courses">
        <div className="ap-section-head">
          <span className="ap-section-label">OUR COURSES</span>
          <h2>Popular Programs</h2>
          <p>Choose from career-focused programs designed for modern industries.</p>
        </div>
        <div className="ap-courses-grid">
          {POPULAR_COURSES.map(c => (
            <div className="ap-course-card" key={c.title}>
              <div className="ap-course-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <a href="#apply-now" className="ap-course-btn">Apply Now</a>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ WHY US ══════════ */}
      <section className="ap-why">
        <div className="ap-section-head">
          <span className="ap-section-label">WHY CHOOSE US</span>
          <h2>Why Students Choose {collegeName}</h2>
        </div>
        <div className="ap-why-grid">
          {[
            { icon: "🎯", text: "Career Focused Programs" },
            { icon: "👨‍🏫", text: "Experienced Faculty" },
            { icon: "💼", text: "Placement Assistance" },
            { icon: "🏆", text: "Industry Recognized Courses" },
            { icon: "📚", text: "Modern Infrastructure" },
            { icon: "🌐", text: "Practical Learning" },
          ].map(item => (
            <div className="ap-why-card" key={item.text}>
              <span className="ap-why-icon">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ RECRUITERS ══════════ */}
      <section className="ap-recruiters">
        <div className="ap-section-head">
          <span className="ap-section-label">TOP RECRUITERS</span>
          <h2>Our Hiring Partners</h2>
        </div>
        <div className="ap-marquee-outer ap-marquee-outer--light">
          <div className="ap-marquee-track ap-marquee-track--slow">
            {[...RECRUITERS, ...RECRUITERS].map((name, i) => (
              <div className="ap-recruiter-logo" key={i}>{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ADMISSION PROCESS ══════════ */}
      <section className="ap-process">
        <div className="ap-section-head">
          <span className="ap-section-label">ADMISSION PROCESS</span>
          <h2>Easy Admission Steps</h2>
        </div>
        <div className="ap-process-grid">
          {[
            { step: "Fill Application Form", desc: "Complete the online form with your personal details." },
            { step: "Get Counseling Call",   desc: "Our counselor will guide you on the right program." },
            { step: "Submit Documents",      desc: "Upload your academic certificates and ID proof." },
            { step: "Confirm Admission",     desc: "Pay fees and secure your seat." },
          ].map((s, i) => (
            <div className="ap-process-card" key={s.step}>
              <div className="ap-process-num">{i + 1}</div>
              <h4>{s.step}</h4>
              <p>{s.desc}</p>
              {i < 3 && <div className="ap-process-connector" />}
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ SCHOLARSHIP ══════════ */}
      <section className="ap-scholarship">
        <div className="ap-scholarship-content">
          <div>
            <span className="ap-section-label ap-section-label--white">SCHOLARSHIPS AVAILABLE</span>
            <h2>Get Up To 100% Scholarship</h2>
            <p>Merit based scholarships available for deserving students at {collegeName}.</p>
          </div>
          <a href="#apply-now" className="ap-scholarship-btn">Apply for Scholarship →</a>
        </div>
      </section>

      {/* ══════════ REVIEWS ══════════ */}
      <section className="ap-reviews">
        <div className="ap-section-head">
          <span className="ap-section-label">STUDENT REVIEWS</span>
          <h2>What Students Say</h2>
        </div>
        <div className="ap-reviews-grid">
          {REVIEWS.map(r => (
            <div className="ap-review-card" key={r.name}>
              <div className="ap-review-stars">★★★★★</div>
              <p>{r.text}</p>
              <div className="ap-reviewer">
                <div className="ap-reviewer-avatar">{r.init}</div>
                <div>
                  <div className="ap-reviewer-name">{r.name}</div>
                  <div className="ap-reviewer-course">{r.course}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="ap-faq">
        <div className="ap-section-head">
          <span className="ap-section-label">FAQ</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="ap-faq-box">
          {FAQS.map(f => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="ap-footer">
        © 2026 <strong>{collegeName}</strong>. All rights reserved. &nbsp;|&nbsp; {collegeLoc}
      </footer>

    </div>
  );
}
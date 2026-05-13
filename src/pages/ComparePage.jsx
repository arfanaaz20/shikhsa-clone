import React, { useState } from "react";
import "../styles/ComparePage.css";

const colleges = [
  {
    id: 1,
    name: "IIM Ahmedabad",
    fullName: "Indian Institute of Management Ahmedabad",
    location: "Vastrapur, Ahmedabad, Gujarat",
    established: "1961",
    type: "Public / Autonomous",
    rating: 4.8,
    totalReviews: 1243,
    nirfRank: "#1",
    qs: "#56 (Asia)",
    approved: ["UGC", "AICTE", "AACSB"],
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    logo: "🏛️",
    color: "#003087",
    course: "MBA (PGP)",
    duration: "2 Years",
    totalFees: "₹23 Lakh",
    feesPerYear: "₹11.5 Lakh",
    eligibility: "Graduation (50%)",
    exam: "CAT",
    cutoff: "99+ percentile",
    seats: 400,
    mode: "Full Time",
    hostel: "Available",
    scholarship: "Merit + Need Based",
    placement: {
      rate: "99%",
      highest: "₹1.08 CPA",
      avg: "₹35.1 LPA",
      median: "₹32 LPA",
      topRecruiters: ["McKinsey", "BCG", "Goldman Sachs", "Amazon", "Bain & Co."],
    },
    ratings: {
      academics: 4.9,
      faculty: 4.8,
      infrastructure: 4.7,
      placements: 4.9,
      value: 4.5,
      social: 4.6,
    },
    pros: ["#1 MBA college in India", "Top global recruiters", "Strong alumni network"],
    cons: ["Very high CAT cutoff (99+)", "Expensive fees", "Extremely competitive"],
  },
  {
    id: 2,
    name: "IIM Bangalore",
    fullName: "Indian Institute of Management Bangalore",
    location: "Bannerghatta Road, Bengaluru, Karnataka",
    established: "1973",
    type: "Public / Autonomous",
    rating: 4.7,
    totalReviews: 987,
    nirfRank: "#2",
    qs: "#61 (Asia)",
    approved: ["UGC", "AICTE", "AMBA"],
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    logo: "🎓",
    color: "#8B0000",
    course: "MBA (PGP)",
    duration: "2 Years",
    totalFees: "₹24 Lakh",
    feesPerYear: "₹12 Lakh",
    eligibility: "Graduation (50%)",
    exam: "CAT",
    cutoff: "99+ percentile",
    seats: 412,
    mode: "Full Time",
    hostel: "Available",
    scholarship: "Merit + Need Based",
    placement: {
      rate: "100%",
      highest: "₹1.12 CPA",
      avg: "₹34.07 LPA",
      median: "₹30 LPA",
      topRecruiters: ["Deloitte", "Microsoft", "Flipkart", "JP Morgan", "KPMG"],
    },
    ratings: {
      academics: 4.8,
      faculty: 4.7,
      infrastructure: 4.8,
      placements: 4.8,
      value: 4.4,
      social: 4.7,
    },
    pros: ["Strong in tech & consulting", "Bangalore tech ecosystem", "Great campus diversity"],
    cons: ["High living cost in Bangalore", "Intense competition inside", "Expensive fees"],
  },
];

const TABS = ["Overview", "Courses & Fees", "Placements", "Admission", "Rankings", "Reviews"];

export default function ComparePage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState("");
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="cp-page">

      {/* BREADCRUMB */}
      <div className="cp-breadcrumb">
        <span>Home</span>
        <span className="cp-sep">›</span>
        <span>MBA</span>
        <span className="cp-sep">›</span>
        <span>Compare Colleges</span>
        <span className="cp-sep">›</span>
        <span className="cp-bc-active">IIM Ahmedabad vs IIM Bangalore</span>
      </div>

      {/* PAGE TITLE */}
      <div className="cp-title-row">
        <h1 className="cp-title">
          <span style={{ color: colleges[0].color }}>{colleges[0].name}</span>
          <span className="cp-vs-badge">VS</span>
          <span style={{ color: colleges[1].color }}>{colleges[1].name}</span>
        </h1>
        <p className="cp-subtitle">
          Compare MBA fees, placements, CAT cutoff, rankings &amp; campus life — side by side
        </p>
      </div>

      {/* COLLEGE HEADER CARDS */}
      <div className="cp-header-grid">
        <div className="cp-header-spacer" />

        {colleges.map((c) => (
          <div className="cp-header-card" key={c.id} style={{ "--accent": c.color }}>
            <div className="cp-hcard-img-wrap">
              <img src={c.image} alt={c.name} />
              <div className="cp-hcard-overlay" />
              <div className="cp-hcard-rank" style={{ background: c.color }}>
                {c.nirfRank} NIRF
              </div>
            </div>

            <div className="cp-hcard-body">
              <div className="cp-hcard-meta">
                <span className="cp-hcard-emoji">{c.logo}</span>
                <div>
                  <h2 className="cp-hcard-name">{c.name}</h2>
                  <p className="cp-hcard-full">{c.fullName}</p>
                </div>
              </div>

              <p className="cp-hcard-loc">📍 {c.location}</p>

              <div className="cp-hcard-rating">
                <span className="cp-stars-filled" style={{ color: c.color }}>
                  {"★".repeat(Math.floor(c.rating))}
                </span>
                <span className="cp-stars-empty">
                  {"★".repeat(5 - Math.floor(c.rating))}
                </span>
                <span className="cp-rating-num">{c.rating}</span>
                <span className="cp-rating-count">({c.totalReviews} Reviews)</span>
              </div>

              <div className="cp-chips">
                {c.approved.map((a) => (
                  <span key={a} className="cp-chip" style={{ borderColor: c.color, color: c.color }}>
                    {a}
                  </span>
                ))}
              </div>

              <div className="cp-hcard-btns">
                <button
  className="cp-btn-apply"
  style={{ background: c.color }}
  onClick={() => {
    setShowForm(true);
    setSelectedCollege(c.name);
  }}
>
  Apply Now
</button>
                <button className="cp-btn-brochure">
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* STICKY TABS */}
      <div className="cp-tabs-bar">
        {TABS.map((t) => (
          <button
            key={t}
            className={`cp-tab-btn ${activeTab === t ? "cp-tab-active" : ""}`}
            onClick={() => setActiveTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* TAB CONTENT */}
      <div className="cp-content">

        {/* ── OVERVIEW ── */}
        {activeTab === "Overview" && (
          <>
            <CompareTable
              title="Basic Information"
              rows={[
                { label: "Established", values: [colleges[0].established, colleges[1].established] },
                { label: "Institute Type", values: [colleges[0].type, colleges[1].type] },
                { label: "Location", values: [colleges[0].location, colleges[1].location] },
                { label: "NIRF Ranking 2024", values: [colleges[0].nirfRank, colleges[1].nirfRank], highlight: true },
                { label: "QS Asia Ranking", values: [colleges[0].qs, colleges[1].qs] },
                { label: "Approved By", values: [colleges[0].approved.join(", "), colleges[1].approved.join(", ")] },
                { label: "Hostel", values: [colleges[0].hostel, colleges[1].hostel] },
                { label: "Scholarship", values: [colleges[0].scholarship, colleges[1].scholarship] },
              ]}
            />

            <div className="cp-pros-cons-wrap">
              {colleges.map((c) => (
                <div key={c.id} className="cp-pros-cons" style={{ "--accent": c.color }}>
                  <h4 style={{ color: c.color }}>✦ {c.name}</h4>
                  <div className="cp-pros-list">
                    {c.pros.map((p, i) => (
                      <div key={i} className="cp-pro">
                        <span className="cp-pro-dot" style={{ background: c.color }} />
                        {p}
                      </div>
                    ))}
                  </div>
                  <div className="cp-cons-list">
                    {c.cons.map((con, i) => (
                      <div key={i} className="cp-con">
                        <span className="cp-con-dot" />
                        {con}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── COURSES & FEES ── */}
        {activeTab === "Courses & Fees" && (
          <CompareTable
            title="Course & Fee Comparison"
            rows={[
              { label: "Course", values: [colleges[0].course, colleges[1].course] },
              { label: "Duration", values: [colleges[0].duration, colleges[1].duration] },
              { label: "Total Course Fees", values: [colleges[0].totalFees, colleges[1].totalFees], highlight: true },
              { label: "Fees Per Year", values: [colleges[0].feesPerYear, colleges[1].feesPerYear] },
              { label: "Mode of Study", values: [colleges[0].mode, colleges[1].mode] },
              { label: "Total Seats", values: [colleges[0].seats, colleges[1].seats] },
              { label: "Scholarship Available", values: [colleges[0].scholarship, colleges[1].scholarship] },
            ]}
          />
        )}

        {/* ── PLACEMENTS ── */}
        {activeTab === "Placements" && (
          <>
            <CompareTable
              title="Placement Statistics 2024"
              rows={[
                { label: "Placement Rate", values: [colleges[0].placement.rate, colleges[1].placement.rate], highlight: true },
                { label: "Highest Package", values: [colleges[0].placement.highest, colleges[1].placement.highest], highlight: true },
                { label: "Average Package", values: [colleges[0].placement.avg, colleges[1].placement.avg] },
                { label: "Median Package", values: [colleges[0].placement.median, colleges[1].placement.median] },
              ]}
            />

            <div className="cp-recruiters-wrap">
              {colleges.map((c) => (
                <div key={c.id} className="cp-recruiters">
                  <h4 style={{ color: c.color }}>Top Recruiters — {c.name}</h4>
                  <div className="cp-recruiter-chips">
                    {c.placement.topRecruiters.map((r, i) => (
                      <span key={i} className="cp-recruiter" style={{ borderLeft: `3px solid ${c.color}` }}>
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── ADMISSION ── */}
        {activeTab === "Admission" && (
          <CompareTable
            title="Admission Process & Cutoffs"
            rows={[
              { label: "Entrance Exam", values: [colleges[0].exam, colleges[1].exam] },
              { label: "CAT Cutoff 2024", values: [colleges[0].cutoff, colleges[1].cutoff], highlight: true },
              { label: "Eligibility", values: [colleges[0].eligibility, colleges[1].eligibility] },
              { label: "Total Seats", values: [colleges[0].seats, colleges[1].seats] },
              { label: "Mode", values: [colleges[0].mode, colleges[1].mode] },
              { label: "Selection Process", values: ["CAT → WAT → PI", "CAT → WAT → PI"] },
            ]}
          />
        )}

        {/* ── RANKINGS ── */}
        {activeTab === "Rankings" && (
          <CompareTable
            title="Rankings & Accreditations"
            rows={[
              { label: "NIRF Overall 2024", values: [colleges[0].nirfRank, colleges[1].nirfRank], highlight: true },
              { label: "NIRF Management 2024", values: ["#1", "#2"], highlight: true },
              { label: "QS Asia Ranking", values: [colleges[0].qs, colleges[1].qs] },
              { label: "Established", values: [colleges[0].established, colleges[1].established] },
              { label: "Accreditations", values: [colleges[0].approved.join(", "), colleges[1].approved.join(", ")] },
            ]}
          />
        )}

        {/* ── REVIEWS ── */}
        {activeTab === "Reviews" && (
          <div className="cp-reviews-wrap">
            <h3 className="cp-section-title">Student Ratings Comparison</h3>

            <div className="cp-legend">
              {colleges.map((c) => (
                <span key={c.id} className="cp-legend-item">
                  <span className="cp-legend-dot" style={{ background: c.color }} />
                  {c.name}
                </span>
              ))}
            </div>

            {Object.keys(colleges[0].ratings).map((key) => (
              <div key={key} className="cp-rating-row">
                <div className="cp-rrating-label">{capitalize(key)}</div>
                <div className="cp-bars">
                  {colleges.map((c) => (
                    <div key={c.id} className="cp-bar-row">
                      <span className="cp-bar-college">{c.name}</span>
                      <div className="cp-bar-bg">
                        <div
                          className="cp-bar-fill"
                          style={{
                            width: `${(c.ratings[key] / 5) * 100}%`,
                            background: c.color,
                          }}
                        />
                      </div>
                      <span className="cp-bar-val">{c.ratings[key]}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (

  <div
    className="cp-form-overlay"
    onClick={() => setShowForm(false)}
  >

    <div
      className="cp-form-modal"
      onClick={(e) => e.stopPropagation()}
    >

      <button
        className="cp-close-btn"
        onClick={() => setShowForm(false)}
      >
        ✕
      </button>

      <h2>
        Apply for {selectedCollege}
      </h2>

      <p>
        Fill the form and our counselor will contact you shortly.
      </p>

      <form className="cp-apply-form">

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="tel"
          placeholder="Phone Number"
        />

        <input
          type="email"
          placeholder="Email Address"
        />

        <select>
          <option>Select Course</option>
          <option>MBA</option>
          <option>B.Tech</option>
          <option>M.Tech</option>
        </select>

        <button type="submit">
          Submit Application
        </button>

      </form>

    </div>

  </div>

)}

      {/* SIMILAR COMPARISONS */}
      <div className="cp-similar">
        <h3>Similar Comparisons</h3>
        <div className="cp-similar-list">
          {[
            "IIM Ahmedabad vs IIM Calcutta",
            "IIM Bangalore vs IIM Lucknow",
            "IIM Ahmedabad vs FMS Delhi",
            "IIM Bangalore vs XLRI Jamshedpur",
            "IIM Calcutta vs IIM Lucknow",
            "FMS Delhi vs MDI Gurgaon",
          ].map((item) => (
            <div key={item} className="cp-similar-card">
              🔗 {item}
              <span className="cp-similar-arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── REUSABLE COMPARISON TABLE ─── */
function CompareTable({ title, rows }) {
  return (
    <div className="cp-table-wrap">
      <div className="cp-table-title-row">
        <div className="cp-table-label-head">{title}</div>
        {colleges.map((c) => (
          <div
            key={c.id}
            className="cp-table-col-head"
            style={{ borderTop: `4px solid ${c.color}` }}
          >
            {c.name}
          </div>
        ))}
      </div>

      {rows.map((row, i) => (
        <div
          key={i}
          className={`cp-table-row ${row.highlight ? "cp-row-hl" : ""} ${
            i % 2 === 0 ? "cp-row-even" : ""
          }`}
        >
          <div className="cp-td-label">{row.label}</div>
          {row.values.map((val, j) => (
            <div key={j} className={`cp-td-val ${row.highlight ? "cp-val-hl" : ""}`}>
              {val}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
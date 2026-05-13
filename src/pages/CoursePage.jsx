import React, { useState } from "react";
import "../styles/CoursePage.css";
import { useNavigate } from "react-router-dom";

/* ─────────────────────────────────────────
   STATIC DATA — COLLEGES
───────────────────────────────────────── */

const COLLEGES = [
  {
    rank: 1, name: "IIT Madras", loc: "Chennai, Tamil Nadu", type: "Government",
    nirf: 1, rating: "4.9", fees: "₹2.3L/yr", placement: 98, avg: "₹22 LPA",
    high: "₹1.2 Cr", intake: 2000, tags: ["IIT", "NAAC A++", "NIRF #1"], approved: "AICTE",
  },
  {
    rank: 2, name: "IIT Delhi", loc: "New Delhi, Delhi", type: "Government",
    nirf: 2, rating: "4.8", fees: "₹2.2L/yr", placement: 97, avg: "₹20 LPA",
    high: "₹1.0 Cr", intake: 1800, tags: ["IIT", "NAAC A++", "NIRF Top 5"], approved: "AICTE",
  },
  {
    rank: 3, name: "IIT Bombay", loc: "Mumbai, Maharashtra", type: "Government",
    nirf: 3, rating: "4.9", fees: "₹2.4L/yr", placement: 98, avg: "₹21 LPA",
    high: "₹1.1 Cr", intake: 1900, tags: ["IIT", "NAAC A++", "NIRF Top 5"], approved: "UGC",
  },
  {
    rank: 4, name: "IIT Kanpur", loc: "Kanpur, Uttar Pradesh", type: "Government",
    nirf: 4, rating: "4.7", fees: "₹2.1L/yr", placement: 95, avg: "₹18 LPA",
    high: "₹90 LPA", intake: 1700, tags: ["IIT", "NAAC A++"], approved: "AICTE",
  },
  {
    rank: 5, name: "IIT Kharagpur", loc: "Kharagpur, West Bengal", type: "Government",
    nirf: 5, rating: "4.7", fees: "₹2.0L/yr", placement: 95, avg: "₹17 LPA",
    high: "₹85 LPA", intake: 2100, tags: ["IIT", "NAAC A++", "NIRF Top 5"], approved: "UGC",
  },
  {
    rank: 6, name: "IIT Roorkee", loc: "Roorkee, Uttarakhand", type: "Government",
    nirf: 6, rating: "4.6", fees: "₹2.1L/yr", placement: 94, avg: "₹14 LPA",
    high: "₹80 LPA", intake: 1800, tags: ["IIT", "NAAC A++", "NIRF Top 10"], approved: "AICTE",
  },
  {
    rank: 7, name: "IIT Guwahati", loc: "Guwahati, Assam", type: "Government",
    nirf: 7, rating: "4.5", fees: "₹2.0L/yr", placement: 91, avg: "₹13 LPA",
    high: "₹72 LPA", intake: 1200, tags: ["IIT", "NAAC A++"], approved: "UGC",
  },
  {
    rank: 8, name: "IIT Hyderabad", loc: "Sangareddy, Telangana", type: "Government",
    nirf: 8, rating: "4.4", fees: "₹2.2L/yr", placement: 90, avg: "₹12 LPA",
    high: "₹65 LPA", intake: 900, tags: ["IIT", "NAAC A+"], approved: "AICTE",
  },
  {
    rank: 9, name: "NIT Trichy", loc: "Tiruchirappalli, Tamil Nadu", type: "Government",
    nirf: 9, rating: "4.4", fees: "₹1.8L/yr", placement: 88, avg: "₹11 LPA",
    high: "₹55 LPA", intake: 900, tags: ["NIT", "NAAC A++", "NIRF Top 10"], approved: "AICTE",
  },
  {
    rank: 10, name: "IIT (ISM) Dhanbad", loc: "Dhanbad, Jharkhand", type: "Government",
    nirf: 11, rating: "4.2", fees: "₹1.9L/yr", placement: 85, avg: "₹10 LPA",
    high: "₹48 LPA", intake: 800, tags: ["IIT", "NAAC A"], approved: "UGC",
  },
  {
    rank: 11, name: "Jadavpur University", loc: "Kolkata, West Bengal", type: "Government",
    nirf: 12, rating: "4.3", fees: "₹28K/yr", placement: 82, avg: "₹9 LPA",
    high: "₹40 LPA", intake: 700, tags: ["State Univ", "NAAC A"], approved: "UGC",
  },
  {
    rank: 12, name: "BITS Pilani", loc: "Pilani, Rajasthan", type: "Deemed",
    nirf: 27, rating: "4.5", fees: "₹5.8L/yr", placement: 90, avg: "₹14 LPA",
    high: "₹72 LPA", intake: 1200, tags: ["Deemed", "NAAC A", "Autonomous"], approved: "UGC",
  },
  {
    rank: 13, name: "VIT Vellore", loc: "Vellore, Tamil Nadu", type: "Private",
    nirf: 15, rating: "4.2", fees: "₹3.8L/yr", placement: 85, avg: "₹8 LPA",
    high: "₹45 LPA", intake: 7000, tags: ["Deemed", "NAAC A++"], approved: "AICTE",
  },
  {
    rank: 14, name: "PSG College of Technology", loc: "Coimbatore, Tamil Nadu", type: "Private",
    nirf: 32, rating: "4.1", fees: "₹1.4L/yr", placement: 80, avg: "₹7 LPA",
    high: "₹38 LPA", intake: 2400, tags: ["Autonomous", "NAAC A"], approved: "AICTE",
  },
  {
    rank: 15, name: "Thapar Institute of Engineering", loc: "Patiala, Punjab", type: "Deemed",
    nirf: 34, rating: "4.0", fees: "₹4.2L/yr", placement: 82, avg: "₹8 LPA",
    high: "₹42 LPA", intake: 1600, tags: ["Deemed", "NAAC A"], approved: "UGC",
  },
  {
    rank: 16, name: "NIT Warangal", loc: "Warangal, Telangana", type: "Government",
    nirf: 13, rating: "4.3", fees: "₹1.7L/yr", placement: 86, avg: "₹10 LPA",
    high: "₹52 LPA", intake: 950, tags: ["NIT", "NAAC A++"], approved: "AICTE",
  },
  {
    rank: 17, name: "NIT Surathkal", loc: "Mangalore, Karnataka", type: "Government",
    nirf: 14, rating: "4.2", fees: "₹1.6L/yr", placement: 84, avg: "₹10 LPA",
    high: "₹50 LPA", intake: 900, tags: ["NIT", "NAAC A+"], approved: "AICTE",
  },
  {
    rank: 18, name: "IIT Indore", loc: "Indore, Madhya Pradesh", type: "Government",
    nirf: 16, rating: "4.1", fees: "₹2.0L/yr", placement: 83, avg: "₹11 LPA",
    high: "₹58 LPA", intake: 700, tags: ["IIT", "NAAC A"], approved: "UGC",
  },
  {
    rank: 19, name: "DTU Delhi", loc: "New Delhi, Delhi", type: "Government",
    nirf: 18, rating: "4.0", fees: "₹1.8L/yr", placement: 81, avg: "₹9 LPA",
    high: "₹44 LPA", intake: 1500, tags: ["State Univ", "NAAC A+"], approved: "AICTE",
  },
  {
    rank: 20, name: "IIIT Hyderabad", loc: "Hyderabad, Telangana", type: "Deemed",
    nirf: 20, rating: "4.4", fees: "₹3.5L/yr", placement: 92, avg: "₹16 LPA",
    high: "₹80 LPA", intake: 600, tags: ["Deemed", "NAAC A+", "Autonomous"], approved: "UGC",
  },
];

/* ─────────────────────────────────────────
   STATIC DATA — YOUTUBE VIDEOS
───────────────────────────────────────── */

const VIDEOS = [
  {
    id: "v1",
    title: "IIT Madras Campus Tour 2024 | Full Walkthrough",
    channel: "College Dunia",
    views: "4.2M",
    duration: "18:32",
    uploaded: "2 months ago",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    tags: ["Campus Tour", "IIT Madras"],
    likes: "98K",
    description: "Complete campus tour of IIT Madras including hostels, labs, and canteen.",
  },
  {
    id: "v2",
    title: "Top 10 Engineering Colleges India 2025 | Rankings Explained",
    channel: "Shiksha Official",
    views: "2.8M",
    duration: "22:15",
    uploaded: "3 months ago",
    thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=9bZkp7q19f0",
    tags: ["Rankings", "NIRF 2025"],
    likes: "62K",
    description: "Detailed breakdown of NIRF 2025 rankings and what they mean for students.",
  },
  {
    id: "v3",
    title: "IIT vs NIT vs BITS — Which is Better? Honest Review",
    channel: "ExamPro India",
    views: "6.1M",
    duration: "31:08",
    uploaded: "5 months ago",
    thumbnail: "https://img.youtube.com/vi/ysz5S6PUM-U/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    tags: ["IIT", "NIT", "BITS", "Comparison"],
    likes: "145K",
    description: "Honest comparison of IIT, NIT and BITS Pilani — placements, fees, culture.",
  },
  {
    id: "v4",
    title: "JEE 2025 College Predictor | Which College Will You Get?",
    channel: "Careers360",
    views: "3.5M",
    duration: "14:47",
    uploaded: "1 month ago",
    thumbnail: "https://img.youtube.com/vi/fJ9rUzIMcZQ/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=fJ9rUzIMcZQ",
    tags: ["JEE", "College Predictor", "2025"],
    likes: "71K",
    description: "Use your JEE rank to predict which IIT/NIT/IIIT you can get.",
  },
  {
    id: "v5",
    title: "NIT Trichy Student Life Vlog | Day in My Life",
    channel: "EngineerBhai",
    views: "1.9M",
    duration: "16:22",
    uploaded: "4 months ago",
    thumbnail: "https://img.youtube.com/vi/2Vv-BfVoq4g/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
    tags: ["NIT Trichy", "Student Life", "Vlog"],
    likes: "43K",
    description: "A day in my life at NIT Trichy — classes, mess food, and hostel fun.",
  },
  {
    id: "v6",
    title: "BITS Pilani Placements 2024 | Real Numbers Revealed",
    channel: "CollegeDekho",
    views: "2.2M",
    duration: "19:55",
    uploaded: "6 months ago",
    thumbnail: "https://img.youtube.com/vi/LsoLEjrDogU/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=LsoLEjrDogU",
    tags: ["BITS Pilani", "Placements", "2024"],
    likes: "55K",
    description: "Verified placement data from BITS Pilani 2024 batch — averages, top recruiters.",
  },
  {
    id: "v7",
    title: "VIT Vellore — Worth the Fees? Honest Student Review",
    channel: "Campus Times",
    views: "1.4M",
    duration: "12:40",
    uploaded: "7 months ago",
    thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=9bZkp7q19f0",
    tags: ["VIT", "Private College", "Review"],
    likes: "31K",
    description: "Student perspective on fees, placements and campus life at VIT Vellore.",
  },
  {
    id: "v8",
    title: "IIT Bombay vs IIT Delhi — Full Comparison 2025",
    channel: "JEE Wallah",
    views: "5.0M",
    duration: "28:12",
    uploaded: "2 months ago",
    thumbnail: "https://img.youtube.com/vi/ysz5S6PUM-U/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    tags: ["IIT Bombay", "IIT Delhi", "Comparison"],
    likes: "118K",
    description: "Head-to-head comparison of IIT Bombay and IIT Delhi on every parameter.",
  },
  {
    id: "v9",
    title: "How to Choose Engineering Branch | CSE vs ECE vs ME",
    channel: "Physics Wallah",
    views: "8.3M",
    duration: "35:00",
    uploaded: "8 months ago",
    thumbnail: "https://img.youtube.com/vi/fJ9rUzIMcZQ/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=fJ9rUzIMcZQ",
    tags: ["Branch Selection", "CSE", "ECE"],
    likes: "200K",
    description: "Alakh Pandey explains how to pick the right engineering branch for your career.",
  },
];

/* ─────────────────────────────────────────
   STATIC DATA — YOUTUBE PLAYLISTS
───────────────────────────────────────── */

const PLAYLISTS = [
  {
    id: "p1",
    title: "Complete JEE 2025 College Guide",
    channel: "Careers360",
    videoCount: 48,
    totalViews: "12M",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    url: "https://www.youtube.com/playlist?list=PLrAXtmErZgOeiKm4sgNOknkLkA4eAkZZp",
    lastUpdated: "April 2025",
    description: "Everything about JEE counseling, college selection, cutoffs and admission.",
    tags: ["JEE", "Counseling", "2025"],
  },
  {
    id: "p2",
    title: "IIT Campus Tours — All 23 IITs",
    channel: "College Dunia",
    videoCount: 23,
    totalViews: "38M",
    thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
    url: "https://www.youtube.com/playlist?list=PLx65qkgCWNJIgq1Mj0rtsthQOCUX7VTLH",
    lastUpdated: "March 2025",
    description: "In-depth campus tours of every IIT — hostels, labs, canteens and sports.",
    tags: ["IIT", "Campus Tour", "All IITs"],
  },
  {
    id: "p3",
    title: "NIT Ranking & Reviews Series",
    channel: "EngineerBhai",
    videoCount: 31,
    totalViews: "9M",
    thumbnail: "https://img.youtube.com/vi/ysz5S6PUM-U/hqdefault.jpg",
    url: "https://www.youtube.com/playlist?list=PLVLoWQFkZbhWjZlVilGGEV__7Pnc8I0Av",
    lastUpdated: "February 2025",
    description: "Detailed reviews, placement data and student interviews for every NIT.",
    tags: ["NIT", "Review", "Placements"],
  },
  {
    id: "p4",
    title: "Engineering Branch Masterclass",
    channel: "Physics Wallah",
    videoCount: 18,
    totalViews: "25M",
    thumbnail: "https://img.youtube.com/vi/LsoLEjrDogU/hqdefault.jpg",
    url: "https://www.youtube.com/playlist?list=PLONRZjyeH4qNpEHf_3IEBs_zs0BNVML_w",
    lastUpdated: "January 2025",
    description: "CSE, ECE, ME, Civil — pros, cons, salary and future scope of every branch.",
    tags: ["Branch Guide", "CSE", "ECE", "Salary"],
  },
  {
    id: "p5",
    title: "Private vs Government College Debate",
    channel: "Shiksha Official",
    videoCount: 12,
    totalViews: "6M",
    thumbnail: "https://img.youtube.com/vi/2Vv-BfVoq4g/hqdefault.jpg",
    url: "https://www.youtube.com/playlist?list=PLx65qkgCWNJIs8bTfyCBs8H5dMmRMFa-7",
    lastUpdated: "May 2025",
    description: "Real comparisons of government vs private colleges — ROI, placements, fees.",
    tags: ["Private", "Government", "Comparison"],
  },
  {
    id: "p6",
    title: "Student Life at Top Engineering Colleges",
    channel: "Campus Times",
    videoCount: 42,
    totalViews: "18M",
    thumbnail: "https://img.youtube.com/vi/fJ9rUzIMcZQ/hqdefault.jpg",
    url: "https://www.youtube.com/playlist?list=PLrAXtmErZgOehbcHd0MkW34G04TKbNgPw",
    lastUpdated: "April 2025",
    description: "Day-in-life vlogs, hostel tours and campus culture at IITs, NITs and BITS.",
    tags: ["Student Life", "Vlog", "Campus"],
  },
];

/* ─────────────────────────────────────────
   OTHER CONSTANTS
───────────────────────────────────────── */

const SORT_OPTIONS = [
  { label: "Sort by: NIRF Rank",      key: "nirf" },
  { label: "Sort by: Fees (Low–High)", key: "fees" },
  { label: "Sort by: Placement %",    key: "placement" },
  { label: "Sort by: Rating",         key: "rating" },
];

const PAGES = [1, 2, 3, "…", 10, 11, 12];

const TABS = [
  { key: "colleges",  label: "🏛️ Colleges",  count: "4,812" },
  { key: "videos",    label: "▶️ Videos",    count: "9" },
  { key: "playlists", label: "📋 Playlists", count: "6" },
];

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */

function tagClass(tag) {
  if (tag.includes("IIT") || tag.includes("NIT")) return "crp-tag crp-tag--blue";
  if (tag.includes("NAAC A++"))                    return "crp-tag crp-tag--green";
  if (tag.includes("Deemed"))                      return "crp-tag crp-tag--amber";
  return "crp-tag crp-tag--gray";
}

/* ─────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────── */

function FilterGroup({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="crp-filter-group">
      <button className="crp-filter-title" onClick={() => setOpen(!open)}>
        {title}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          className={`crp-filter-arrow${open ? " crp-filter-arrow--open" : ""}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && <div className="crp-filter-body">{children}</div>}
    </div>
  );
}

function FilterCheckbox({ label, count, defaultChecked = false }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <label className="crp-filter-option">
      <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
      {label}
      {count && <span className="crp-filter-count">{count}</span>}
    </label>
  );
}

function PlacementBar({ pct }) {
  return (
    <div className="crp-placement-bar">
      <span className="crp-placement-label">Placement</span>
      <div className="crp-p-track">
        <div className="crp-p-fill" style={{ width: `${pct}%` }} />
      </div>
      <span className="crp-p-pct">{pct}%</span>
    </div>
  );
}

function CollegeCard({ college, onCompare, compareSelected }) {
  return (
    <div className="crp-college-card">
      <div className="crp-rank-box">
        <span className="crp-rank-num">{college.rank}</span>
        <span className="crp-rank-label">Rank</span>
      </div>
      <div className="crp-college-main">
        <div className="crp-college-name-row">
          <span className="crp-college-name">{college.name}</span>
          <span className="crp-approved-badge">{college.approved} Approved</span>
        </div>
        <div className="crp-college-loc">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          {college.loc}&nbsp;·&nbsp;{college.type}&nbsp;·&nbsp;NIRF #{college.nirf}
        </div>
        <div className="crp-college-tags">
          {college.tags.map((t, i) => <span key={i} className={tagClass(t)}>{t}</span>)}
        </div>
        <div className="crp-college-stats">
          <div className="crp-stat">
            <span className="crp-stat-val">{college.avg}</span>
            <span className="crp-stat-lbl">Avg Package</span>
          </div>
          <div className="crp-stat">
            <span className="crp-stat-val">{college.high}</span>
            <span className="crp-stat-lbl">Highest Pkg</span>
          </div>
          <div className="crp-stat">
            <span className="crp-stat-val">{college.intake.toLocaleString()}</span>
            <span className="crp-stat-lbl">Intake</span>
          </div>
        </div>
        <PlacementBar pct={college.placement} />
      </div>
      <div className="crp-college-right">
        <div className="crp-rating-pill">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          {college.rating}
        </div>
        <div className="crp-fees-block">
          <span className="crp-fees-val">{college.fees}</span>
          <span className="crp-fees-lbl">Annual Fees</span>
        </div>
        <div className="crp-btn-row">
          <button
            className={`crp-btn-compare${compareSelected ? " crp-btn-compare--active" : ""}`}
            onClick={() => onCompare(college.rank)}
          >
            {compareSelected ? "✓ Added" : "+ Compare"}
          </button>
         <a href="/apply" className="crp-btn-apply">
  Apply Now ›
</a>
        </div>
      </div>
    </div>
  );
}

function VideoCard({ video }) {
  return (
    <a href={video.url} target="_blank" rel="noopener noreferrer" className="crp-video-card">
      <div className="crp-video-thumb-wrap">
        <img src={video.thumbnail} alt={video.title} className="crp-video-thumb" />
        <span className="crp-video-duration">{video.duration}</span>
        <div className="crp-video-play-overlay">
          <svg viewBox="0 0 24 24" fill="white" width="36" height="36">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
      <div className="crp-video-info">
        <div className="crp-video-channel">{video.channel}</div>
        <div className="crp-video-title">{video.title}</div>
        <p className="crp-video-desc">{video.description}</p>
        <div className="crp-video-tags">
          {video.tags.map((t, i) => <span key={i} className="crp-tag crp-tag--gray">{t}</span>)}
        </div>
        <div className="crp-video-meta">
          <span>👁️ {video.views} views</span>
          <span>👍 {video.likes}</span>
          <span>🕐 {video.uploaded}</span>
        </div>
      </div>
    </a>
  );
}

function PlaylistCard({ playlist }) {
  return (
    <a href={playlist.url} target="_blank" rel="noopener noreferrer" className="crp-playlist-card">
      <div className="crp-playlist-thumb-wrap">
        <img src={playlist.thumbnail} alt={playlist.title} className="crp-playlist-thumb" />
        <div className="crp-playlist-count-badge">
          <svg viewBox="0 0 24 24" fill="white" width="14" height="14">
            <path d="M3 18h13v-2H3v2zm0-5h10v-2H3v2zm0-7v2h13V6H3zm18 9.59L17.42 12 21 8.41 19.59 7l-5 5 5 5L21 15.59z" />
          </svg>
          {playlist.videoCount} videos
        </div>
      </div>
      <div className="crp-playlist-info">
        <div className="crp-video-channel">{playlist.channel}</div>
        <div className="crp-video-title">{playlist.title}</div>
        <p className="crp-video-desc">{playlist.description}</p>
        <div className="crp-video-tags">
          {playlist.tags.map((t, i) => <span key={i} className="crp-tag crp-tag--blue">{t}</span>)}
        </div>
        <div className="crp-video-meta">
          <span>🎬 {playlist.videoCount} videos</span>
          <span>👁️ {playlist.totalViews} views</span>
          <span>📅 {playlist.lastUpdated}</span>
        </div>
      </div>
    </a>
  );
}

function CompareBar({ count, onClear , onCompareNow }) {
  if (count === 0) return null;
  return (
    <div className="crp-compare-bar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
      <span><strong>{count}</strong> college{count > 1 ? "s" : ""} selected for comparison</span>
      <button className="crp-compare-now-btn"    onClick={onCompareNow}
>Compare Now ›</button>
      <button className="crp-compare-clear-btn" onClick={onClear}>✕</button>
    </div>
  );
}

function Pagination({ currentPage, onPageChange }) {
  return (
    <div className="crp-pagination">
      <button className="crp-page-btn" onClick={() => onPageChange(Math.max(1, currentPage - 1))} aria-label="Previous">‹</button>
      {PAGES.map((p, i) =>
        p === "…" ? (
          <span key={i} className="crp-page-ellipsis">…</span>
        ) : (
          <button key={i}
            className={`crp-page-btn${p === currentPage ? " crp-page-btn--active" : ""}`}
            onClick={() => onPageChange(p)}
          >{p}</button>
        )
      )}
      <button className="crp-page-btn" onClick={() => onPageChange(Math.min(12, currentPage + 1))} aria-label="Next">›</button>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */

export default function CollegeRankingPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab]     = useState("colleges");
  const [sortKey, setSortKey]         = useState("nirf");
  const [compareSet, setCompareSet]   = useState(new Set());
  const [maxFee, setMaxFee]           = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode]       = useState("list");
  const [videoFilter, setVideoFilter] = useState("All");
  const [playlistFilter, setPlaylistFilter] = useState("All");

  const sorted = [...COLLEGES].sort((a, b) => {
    if (sortKey === "nirf")      return a.nirf - b.nirf;
    if (sortKey === "placement") return b.placement - a.placement;
    if (sortKey === "rating")    return parseFloat(b.rating) - parseFloat(a.rating);
    return 0;
  });

  const ITEMS_PER_PAGE = 10;
  // const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const paginated = sorted.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  function toggleCompare(rank) {
    setCompareSet((prev) => {
      const next = new Set(prev);
      if (next.has(rank)) { next.delete(rank); }
      else if (next.size < 3) { next.add(rank); }
      return next;
    });
  }

  const allVideoTags = ["All", ...Array.from(new Set(VIDEOS.flatMap(v => v.tags)))];
  const allPlaylistTags = ["All", ...Array.from(new Set(PLAYLISTS.flatMap(p => p.tags)))];

  const filteredVideos = videoFilter === "All" ? VIDEOS : VIDEOS.filter(v => v.tags.includes(videoFilter));
  const filteredPlaylists = playlistFilter === "All" ? PLAYLISTS : PLAYLISTS.filter(p => p.tags.includes(playlistFilter));

  return (
    <div className="crp-page">
      {/* Page Header */}
      <div className="crp-page-header">
        <nav className="crp-breadcrumb">
          <a href="/">Home</a><span>›</span>
          <a href="/engineering">Engineering</a><span>›</span>
          <a href="/engineering/ranking">Rankings</a><span>›</span>
          <span className="crp-breadcrumb--active">Top Engineering Colleges in India</span>
        </nav>
        <h1 className="crp-page-title">Top Engineering Colleges in India 2026</h1>
        <p className="crp-page-sub">Ranked by NIRF &nbsp;·&nbsp; Showing 4,800+ colleges across India &nbsp;·&nbsp; Updated May 2026</p>
      </div>

      {/* Compare Bar */}
      <CompareBar count={compareSet.size} onClear={() => setCompareSet(new Set())}     onCompareNow={() => navigate("/compare")}/>

      {/* Tabs */}
      <div className="crp-tabs">
        {TABS.map(tab => (
          <button
            key={tab.key}
            className={`crp-tab-btn${activeTab === tab.key ? " crp-tab-btn--active" : ""}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
            <span className="crp-tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* ─── COLLEGES TAB ─── */}
      {activeTab === "colleges" && (
        <div className="crp-layout">
          {/* Sidebar */}
          <aside className="crp-sidebar">
            <div className="crp-sidebar-header">
              <span>Filters</span>
              <button className="crp-clear-btn">Clear all</button>
            </div>
            <FilterGroup title="College Type">
              <FilterCheckbox label="Government"       count="1,240" defaultChecked />
              <FilterCheckbox label="Private"          count="2,890" />
              <FilterCheckbox label="Deemed University" count="410" />
              <FilterCheckbox label="Autonomous"       count="260" />
            </FilterGroup>
            <FilterGroup title="Ranking Body">
              <FilterCheckbox label="NIRF"        count="600" defaultChecked />
              <FilterCheckbox label="The Week"    count="200" />
              <FilterCheckbox label="India Today" count="150" />
              <FilterCheckbox label="QS World"    count="40" />
            </FilterGroup>
            <FilterGroup title="Annual Fees">
              <div className="crp-range-wrap">
                <div className="crp-range-labels">
                  <span>₹0</span><span>₹{maxFee}L</span>
                </div>
                <input type="range" min={0} max={15} value={maxFee}
                  onChange={(e) => setMaxFee(Number(e.target.value))} className="crp-range-input" />
              </div>
            </FilterGroup>
            <FilterGroup title="State">
              <FilterCheckbox label="Maharashtra"   count="680" />
              <FilterCheckbox label="Tamil Nadu"    count="520" />
              <FilterCheckbox label="Karnataka"     count="490" />
              <FilterCheckbox label="Uttar Pradesh" count="380" />
              <FilterCheckbox label="Telangana"     count="310" />
              <button className="crp-show-more-btn">+ 28 more states</button>
            </FilterGroup>
            <FilterGroup title="Specialisation">
              <FilterCheckbox label="Computer Science"   count="2,100" />
              <FilterCheckbox label="Mechanical"         count="1,800" />
              <FilterCheckbox label="Electronics & Comm" count="1,650" />
              <FilterCheckbox label="Civil"              count="1,400" />
              <FilterCheckbox label="Electrical"         count="900" />
            </FilterGroup>
            <FilterGroup title="Accreditation">
              <FilterCheckbox label="NAAC A++"      count="82" />
              <FilterCheckbox label="NAAC A+"       count="210" />
              <FilterCheckbox label="NAAC A"        count="480" />
              <FilterCheckbox label="NBA Accredited" count="1,100" />
            </FilterGroup>
          </aside>

          {/* Right */}
          <div className="crp-right">
            <div className="crp-toolbar">
              <p className="crp-result-count">
                Showing <strong>{(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, COLLEGES.length)}</strong> of{" "}
                <strong>4,812</strong> colleges
              </p>
              <select className="crp-sort-select" value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
                {SORT_OPTIONS.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
              </select>
              <div className="crp-view-btns">
                <button className={`crp-view-btn${viewMode === "list" ? " crp-view-btn--active" : ""}`} onClick={() => setViewMode("list")} aria-label="List view">☰</button>
                <button className={`crp-view-btn${viewMode === "grid" ? " crp-view-btn--active" : ""}`} onClick={() => setViewMode("grid")} aria-label="Grid view">⊞</button>
              </div>
            </div>
            <div className={`crp-cards-wrap${viewMode === "grid" ? " crp-cards-wrap--grid" : ""}`}>
              {paginated.map((college) => (
                <CollegeCard key={college.rank} college={college}
                  onCompare={toggleCompare} compareSelected={compareSet.has(college.rank)} />
              ))}
            </div>
            <Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
          </div>
        </div>
      )}

      {/* ─── VIDEOS TAB ─── */}
      {activeTab === "videos" && (
        <div className="crp-media-section">
          <div className="crp-media-filters">
            {allVideoTags.map(tag => (
              <button key={tag}
                className={`crp-media-filter-btn${videoFilter === tag ? " crp-media-filter-btn--active" : ""}`}
                onClick={() => setVideoFilter(tag)}
              >{tag}</button>
            ))}
          </div>
          <p className="crp-result-count" style={{ marginBottom: 14 }}>
            Showing <strong>{filteredVideos.length}</strong> videos
          </p>
          <div className="crp-video-grid">
            {filteredVideos.map(video => <VideoCard key={video.id} video={video} />)}
          </div>
        </div>
      )}

      {/* ─── PLAYLISTS TAB ─── */}
      {activeTab === "playlists" && (
        <div className="crp-media-section">
          <div className="crp-media-filters">
            {allPlaylistTags.map(tag => (
              <button key={tag}
                className={`crp-media-filter-btn${playlistFilter === tag ? " crp-media-filter-btn--active" : ""}`}
                onClick={() => setPlaylistFilter(tag)}
              >{tag}</button>
            ))}
          </div>
          <p className="crp-result-count" style={{ marginBottom: 14 }}>
            Showing <strong>{filteredPlaylists.length}</strong> playlists
          </p>
          <div className="crp-video-grid">
            {filteredPlaylists.map(playlist => <PlaylistCard key={playlist.id} playlist={playlist} />)}
          </div>
        </div>
      )}
    </div>
  );
}
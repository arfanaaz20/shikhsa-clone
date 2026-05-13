import React, { useState } from "react";
import "../styles/Home.css";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  // const [activeIndex, setActiveIndex] = useState(null);
  const [activeTab, setActiveTab] = useState("MBA");

  const faqData = [
    {
      question: "Are online courses credible in India?",
      answer:
        "Acquired from a government-recognized university or institution, online courses hold the same weightage in the industry as on campus full-time courses.",
    },
    {
      question: "Can online courses help you get a job or promotion?",
      answer:
        "Yes, online courses help improve your skills, resume and career opportunities.",
    },
    {
      question: "Which online courses can I pursue after my post graduation?",
      answer:
        "You can pursue MBA, Data Science, Digital Marketing and many other professional courses.",
    },
    {
      question: "How are online courses better than on-campus courses?",
      answer:
        "Online courses offer flexibility, lower fees and learning from anywhere.",
    },
    {
      question: "Do online courses provide a job guarantee?",
      answer:
        "Most online courses do not guarantee jobs but many offer placement support.",
    },
  ];

  const features = [
    { icon: "📝", title: "MBA EXAMS", desc: "Know important dates, preparation tips, syllabus and more" },
    { icon: "🏆", title: "MBA RANKINGS", desc: "Check out latest college rankings from trusted sources" },
    { icon: "🔮", title: "IIM CALL PREDICTOR", desc: "Find your eligibility and chances of getting an IIM call" },
    { icon: "🏫", title: "FIND MBA COLLEGES", desc: "Find colleges based on location, fees and specialization" },
    { icon: "💬", title: "ASK CURRENT STUDENT", desc: "Get answers from students of more than 400 colleges" },
    { icon: "⚖️", title: "COMPARE COLLEGES", desc: "Compare colleges based on salary, fees and ranking" },
  ];

  const tabs = ["MBA", "B.TECH", "MEDICAL", "DESIGN", "MORE"];

  const exams = [
    "CUET", "COMEDK UGET", "SSC GD", "OJEE", "NEET", "MHCET Law",
    "PU-CET (PG)", "UP B.Ed JEE", "AIIMS Nursing", "MAH MCA CET",
    "SAT India", "JoSAA", "SNUCEE", "JMI Entrance Exam", "PUBDET",
    "CFA Exam", "SSAT", "CUET-PG", "TS EAMCET", "RRB NTPC",
    "SNUSAT", "AIAPGET", "AIBE", "RIE CEE", "RUHS",
    "MAH BCA CET", "NIFT Entrance Exam", "JAC Delhi", "MAKAUT CET",
  ];

  const predictCards = [
    { label: "B. Tech.", count: "40 Exams", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=400&auto=format&fit=crop" },
    { label: "MBA", count: "32 Exams", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=400&auto=format&fit=crop" },
    { label: "Medical", count: "86 Exams", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=400&auto=format&fit=crop" },
    { label: "M. Tech", count: "32 Exams", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=400&auto=format&fit=crop" },
    { label: "Design", count: "10 Exams", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400&auto=format&fit=crop" },
    { label: "Law", count: "29 Exams", img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=400&auto=format&fit=crop" },
  ];

  const playlistVideos = [
    { src: "https://www.youtube.com/embed/ysz5S6PUM-U", title: "KL University Placements Explained", views: "695 Views" },
    { src: "https://www.youtube.com/embed/tgbNymZ7vqY", title: "What Makes KLU Stand Out?", views: "70 Views" },
    { src: "https://www.youtube.com/embed/aqz-KE-bpKQ", title: "A Day in the Life at CIT", views: "113K Views" },
    { src: "https://www.youtube.com/embed/jNQXAC9IVRw", title: "Top 10 Things About BIM Trichy", views: "6.1K Views" },
  ];

  const featuredColleges = [
  {
    title: "NEW HORIZON COLLEGE OF ENGINEERING",
    location: "BANGALORE",
    image:
      "https://upload.wikimedia.org/wikipedia/en/5/59/New_Horizon_College_of_Engineering_logo.png",
    desc: "Top Engg College in India | Highest Package: 45 LPA",
  },

  {
    title: "Sapthagiri NPS University",
    location: "Bengaluru",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=300&auto=format&fit=crop",
    desc: "B.E. ADMISSIONS OPEN 2026 | HIGHEST PACKAGE 42 LPA",
  },

  {
    title: "Quantum University",
    location: "Roorkee",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=300&auto=format&fit=crop",
    desc: "Consistently Ranked for Best Placements in North India",
  },

  {
    title: "SRM University - AP",
    location: "Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=300&auto=format&fit=crop",
    desc: "Admissions Open 2026",
  },
];

const regionTabs = [
  "All India",
  "Chandigarh",
  "Delhi/NCR",
  "Bangalore",
  "Pune",
  "Hyderabad",
  "Mumbai (All)",
];

const regionColleges = [
  {
    name: "Chandigarh University (CU)",
    location: "Chandigarh",
    fees: "₹5.12 L",
    rating: "4.2",
    courses: "24 courses",
  },

  {
    name: "Chitkara University, Chandigarh",
    location: "Chandigarh",
    fees: "₹7.00 L",
    rating: "4.4",
    courses: "1 course",
  },

  {
    name: "Chitkara Business School",
    location: "Chandigarh",
    fees: "₹6.40 L",
    rating: "4.4",
    courses: "10 courses",
  },
];

  return (
    <div className="home">

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Find Colleges, Courses &amp; Exams that are Best for You</h1>
          <p>66,000+ Colleges &bull; 4,80,000+ Courses &bull; 6,85,000+ Reviews</p>
          <div className="hero-search">
            <input type="text" placeholder="Search Colleges, Courses, Exams, Questions and Articles" />
            <button>Search</button>
          </div>
        </div>
      </section>

      {/* TABS */}
      <section className="tabs-section">
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active-tab" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="feature-section">
        <div className="feature-grid">
          {features.map((item, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEWS */}
      <section className="news-section">
        <h2>Latest News &amp; Articles</h2>
        <div className="news-grid">
          <div className="news-card">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" alt="VITEEE" />
            <div className="news-content">
              <span className="live">LIVE</span>
              <h3>VITEEE Result 2026 Live Updates: Scorecard Link, Rank List &amp; Cutoff</h3>
              <p>VITEEE 2026 Result is expected to be released anytime soon.</p>
            </div>
          </div>
          <div className="news-card">
            <img src="https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=800&auto=format&fit=crop" alt="NIFT" />
            <div className="news-content">
              <span className="live">LIVE</span>
              <h3>NIFT 2026 Result Updates, Merit List &amp; Final Scorecard</h3>
              <p>The final result of NTA NIFT 2026 is expected soon.</p>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEOS */}
      <section className="video-section">
        <h2>Learn more about Colleges and Exams in these short Videos</h2>
        <div className="video-container">
          <div className="main-video">
            <iframe
              width="100%"
              height="400"
              src="https://www.youtube.com/embed/rAUn1Lom6dw"
              title="Main video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <h3>KL University Placements Explained: Highest Packages, Average Salary &amp; Recruiters</h3>
            <p>695 Views &bull; Mar 3, 2026 &bull; 5 Likes</p>
          </div>
          <div className="playlist">
            <h3>Watch Next Videos</h3>
            <div className="playlist-videos">
              {playlistVideos.map((v, i) => (
                <div className="playlist-item" key={i}>
                  <iframe src={v.src} title={v.title} frameBorder="0"></iframe>
                  <div>
                    <h4>{v.title}</h4>
                    <p>{v.views}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TOP EXAMS */}
      <section className="top-exams-section">
        <h2>Top Exams this month</h2>
        <div className="exam-tags">
          {exams.map((exam, i) => (
            <span key={i}>{exam}</span>
          ))}
        </div>
      </section>

      {/* PREDICT COLLEGES */}
      <section className="predict-section">
        <h2>Predict Colleges based on exams you have taken</h2>
        <div className="predict-grid">
          {predictCards.map((card, i) => (
            <div className="predict-card" key={i}>
              <img src={card.img} alt={card.label} />
              <h3>{card.label}</h3>
              <p>{card.count}</p>
            </div>
          ))}
        </div>
      </section>

{/* FEATURED COLLEGES */}

<section className="featured-section">

  <h2>Featured Colleges</h2>

  <div className="featured-grid">

    {featuredColleges.map((college, i) => (

      <div className="featured-card" key={i}>

        <div className="featured-top">

          <img src={college.image} alt={college.title} />

          <div>

            <h3>{college.title}</h3>

            <p>📍 {college.location}</p>

          </div>

        </div>

        <div className="featured-bottom">
          {college.desc}
        </div>

      </div>

    ))}

  </div>

</section>

{/* REGION COLLEGES */}

<section className="region-section">

  <div className="region-header">

    <div>

      <span className="top-pick">
        Top picks
      </span>

      <h2>
        📍 Top Colleges in your region
      </h2>

    </div>

    <a href="/">View All →</a>

  </div>

  <div className="region-tabs">

    {regionTabs.map((tab, i) => (
      <button key={i}>{tab}</button>
    ))}

  </div>

  <div className="region-grid">

    {regionColleges.map((college, i) => (

      <div className="region-card" key={i}>

        <h3>{college.name}</h3>

        <p>📍 {college.location}</p>

        <hr />

        <div className="region-bottom">

          <div>

            <span>Courses Offered</span>

            <h4>{college.courses}</h4>

          </div>

          <div>

            <span>Total Fees</span>

            <h4>{college.fees}</h4>

          </div>

        </div>

      </div>

    ))}

  </div>

</section>


      {/* FAQ */}
      <section className="faq-section">
        <div className="faq-left">
          <div className="faq-icon">💬</div>
          <h2>CV support</h2>
          <div className="support-box">
            <div className="support-icon">📞</div>
            <div>
              <p>Have a query</p>
              <h4>1800 420 5757</h4>
            </div>
          </div>
        </div>

        <div className="faq-right">
          <h2>Frequently Asked Questions</h2>
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active-faq" : ""}`}
            >
              <div
                className="faq-question"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className="faq-toggle">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </div>
              {activeIndex === index && (
                <div className="faq-answer">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
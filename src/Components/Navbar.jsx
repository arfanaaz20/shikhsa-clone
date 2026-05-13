import React, { useState, useEffect } from "react";
import "../styles/Navbar.css";

// import { useNavigate } from "react-router-dom";
import logo from "../assets/bg infyle.png";
import {
  useNavigate,
  Link,
} from "react-router-dom";

import {
  Search,
  ChevronDown,
  Bell,
  User,
  Menu,
  X,
  ArrowLeft,
} from "lucide-react";

const dropdownData = {
  MBA: {
    "Top Exams": ["CAT", "MAT", "XAT", "GMAT", "SNAP", "NMAT", "CMAT", "IIFT"],
    "Top Colleges": ["IIM Ahmedabad", "IIM Bangalore", "IIM Calcutta", "FMS Delhi", "XLRI Jamshedpur", "MDI Gurgaon"],
    "Specializations": ["Finance", "Marketing", "HR", "Operations", "IT Management", "International Business"],
    "Predict & Compare": ["IIM Call Predictor", "MBA College Predictor", "Compare Colleges", "MBA Rankings"],
  },

  ENGINEERING: {
    "Top Exams": ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE", "SRMJEEE", "MET", "COMEDK UGET"],
    "Top Colleges": ["IIT Bombay", "IIT Delhi", "IIT Madras", "NIT Trichy", "BITS Pilani", "VIT Vellore"],
    "Branches": ["Computer Science", "Electronics", "Mechanical", "Civil", "Chemical", "Electrical"],
    "Predict & Compare": ["JEE Main College Predictor", "JEE Advanced Predictor", "Compare Colleges", "B.Tech Rankings"],
  },

  MEDICAL: {
    "Top Exams": ["NEET UG", "NEET PG", "AIIMS", "JIPMER", "FMGE", "MDS", "PGIMER"],
    "Top Colleges": ["AIIMS Delhi", "JIPMER Puducherry", "CMC Vellore", "AFMC Pune", "Maulana Azad Medical College"],
    "Courses": ["MBBS", "BDS", "BAMS", "BHMS", "B.Sc Nursing", "B.Pharm", "Veterinary"],
    "Predict & Compare": ["NEET College Predictor", "NEET Cutoff", "Compare Medical Colleges", "Medical Rankings"],
  },

  DESIGN: {
    "Top Exams": ["NIFT Entrance Exam", "NID DAT", "UCEED", "CEED", "AIEED", "PEARL Academy"],
    "Top Colleges": ["NIFT Delhi", "NID Ahmedabad", "MIT Institute of Design", "Symbiosis Institute of Design", "IIAD"],
    "Courses": ["B.Des", "M.Des", "Fashion Design", "Interior Design", "Graphic Design", "Product Design"],
    "Predict & Compare": ["NIFT Predictor", "NID Predictor", "Compare Design Colleges", "Design Rankings"],
  },

  MORE: {
    "Law": ["CLAT", "AILET", "LSAT India", "MH CET Law", "Top Law Colleges", "BA LLB", "LLM"],
    "Commerce": ["CA Foundation", "CS Foundation", "CMA", "B.Com", "BBA", "Top Commerce Colleges"],
    "Science": ["B.Sc", "M.Sc", "IISc", "IISER", "Top Science Colleges", "Research Programs"],
    "Arts & Humanities": ["BA", "MA", "BFA", "Mass Communication", "Journalism", "Hotel Management"],
  },

  "STUDY ABROAD": {
    "Top Countries": ["USA", "UK", "Canada", "Australia", "Germany", "New Zealand", "Ireland"],
    "Top Exams": ["IELTS", "TOEFL", "GRE", "GMAT", "SAT", "PTE Academic"],
    "Top Universities": ["Harvard University", "MIT", "Stanford", "Oxford", "Cambridge", "University of Toronto"],
    "Services": ["SOP Writing", "Visa Guidance", "Scholarship Search", "Accommodation Help"],
  },

  COUNSELING: {
    "Services": ["Career Counseling", "College Admission Help", "Entrance Exam Guidance", "Scholarship Guidance"],
    "By Stream": ["Engineering Counseling", "Medical Counseling", "MBA Counseling", "Study Abroad Counseling"],
    "Tools": ["Career Assessment Test", "College Predictor", "Scholarship Finder", "Compare Colleges"],
    "Expert Help": ["1-on-1 Counseling", "Group Sessions", "Webinars", "Ask an Expert"],
  },

  "SKILL HUB ONLINE": {
    "Popular Courses": ["Data Science", "Digital Marketing", "Web Development", "MBA Online", "Python Programming"],
    "By Category": ["Technology", "Management", "Design", "Finance", "Language", "Healthcare"],
    "Certifications": ["Google Certifications", "Microsoft Certifications", "AWS", "PMP", "CFA"],
    "Features": ["Live Classes", "Recorded Sessions", "Doubt Clearing", "Placement Support"],
  },
};

export default function Navbar() {

    const [mobileMenu, setMobileMenu] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const [userName, setUserName] = useState("Arfa");

  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const navigate = useNavigate();

  /* LOAD USER NAME */

  useEffect(() => {

    const savedData = JSON.parse(
      localStorage.getItem("userProfile")
    );

    if (savedData?.name) {
      setUserName(savedData.name);
    }

  }, []);

  /* SEARCH */

  const allItems = [];

  Object.values(dropdownData).forEach((section) => {

    Object.values(section).forEach((items) => {

      items.forEach((item) => {
        allItems.push(item);
      });

    });

  });

  const handleSearch = (value) => {

    setSearchTerm(value);

    if (value.trim() === "") {
      setSearchResults([]);
      return;
    }

    const filtered = allItems.filter((item) =>
      item.toLowerCase().includes(value.toLowerCase())
    );

    setSearchResults(filtered);
  };

  const handleSelect = (item) => {

    setSearchTerm(item);

    setSearchResults([]);

    const element = document.getElementById(
      item.replace(/\s+/g, "-")
    );

    if (element) {

      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      element.classList.add("highlight-search");

      setTimeout(() => {
        element.classList.remove("highlight-search");
      }, 2000);
    }
  };

  return (
    <>
      <nav className="navbar">

        {/* TOP NAVBAR */}
        <div className="top-navbar">

          {/* LOGO */}
           {/* <div className="logo">
             <img src={logo} alt="Infyle Logo" />
          </div>  */}

          <div
  className="logo"
  onClick={() => {
    navigate("/");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }}
>
  <img src={logo} alt="Infyle Logo" />
</div>

          {/* SEARCH */}
          <div className="search-container">

            <input
              type="text"
              placeholder="Search Colleges, Courses, Exams, QnA, & Articles"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />

            <button className="search-btn">
              <Search size={18} />
              Search
            </button>

            {/* SEARCH RESULTS */}

            {searchResults.length > 0 && (

              <div className="search-results">

                {searchResults.map((item, index) => (

                  <div
                    key={index}
                    className="search-item"
                    onClick={() => handleSelect(item)}
                  >
                    {item}
                  </div>

                ))}

              </div>

            )}

          </div>

          {/* RIGHT SECTION */}
          <div className="right-section">

            <Bell size={22} className="icon" />

            <div
              className="profile"
              onClick={() => navigate("/account")}
            >
              <User size={18} />

              <span>{userName}</span>
            </div>

          </div>

          {/* MOBILE MENU ICON */}
          {/* <div
            className="mobile-icon"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X size={28} /> : <Menu size={28} />}
          </div> */}

       <div
  className="mobile-icon"
  onClick={() => {

    setMobileMenu(!mobileMenu);

    if(!mobileMenu){
      document.body.classList.add("menu-open");
    }else{
      document.body.classList.remove("menu-open");
    }

  }}
>

  {mobileMenu ? (
    <ArrowLeft size={28} />
  ) : (
    <Menu size={28} />
  )}

</div>

        </div>

        {/* BOTTOM NAVBAR */}
        <div className="bottom-navbar">

          {Object.keys(dropdownData).map((item) => (

            <div
              key={item}
              className="nav-item"
              // onMouseEnter={() => setActiveDropdown(item)}
              onMouseEnter={() => {
  setActiveDropdown(item);

  setActiveCategory(
    Object.keys(dropdownData[item])[0]
  );
}}
              onMouseLeave={() => setActiveDropdown(null)}
            >

              <a href="/">
                {item} <ChevronDown size={14} />
              </a>

              {activeDropdown === item && (

                // <div className="dropdown-menu">

                //   {Object.entries(dropdownData[item]).map(
                //     ([category, links]) => (

                //       <div
                //         className="dropdown-column"
                //         key={category}
                //       >

                //         <h4 className="dropdown-heading">
                //           {category}
                //         </h4>

                //         {links.map((link) => (

                //           <a
                //             href="/"
                //             className="dropdown-link"
                //             key={link}
                //             id={link.replace(/\s+/g, "-")}
                //           >
                //             {link}
                //           </a>

                //         ))}

                //       </div>
                //     )
                //   )}

                // </div>
                <div className="mega-dropdown">

  {/* LEFT SIDE */}
  <div className="mega-left">

    {Object.keys(dropdownData[item]).map((category) => (

      <div
        key={category}
        className={`mega-left-item ${
          activeCategory === category ? "active" : ""
        }`}
        onMouseEnter={() => setActiveCategory(category)}
      >

        {category}

      </div>

    ))}

  </div>

  {/* RIGHT SIDE */}

  <div className="mega-right">

    <h3 className="mega-title">
      {activeCategory}
    </h3>

    <div className="mega-links">

      {dropdownData[item][activeCategory]?.map((link) => (

        // <a
        //   key={link}
        //   href={`/course/${link
        //     .toLowerCase()
        //     .replace(/\s+/g, "-")}`}
        //   className="mega-link"
        //   id={link.replace(/\s+/g, "-")}
        // >
        //   {link}
        // </a>
        <Link
  key={link}
  to={`/course/${link
    .toLowerCase()
    .replace(/\s+/g, "-")}`}
  className="mega-link"
  id={link.replace(/\s+/g, "-")}
>
  {link}
</Link>

      ))}

    </div>

  </div>

</div>

              )}

            </div>

          ))}

        </div>
      </nav>

      {/* MOBILE MENU */}

      {/* {mobileMenu && (

        <div className="mobile-menu">
          <a href="/">MBA</a>
          <a href="/">Engineering</a>
          <a href="/">Medical</a>
          <a href="/">Design</a>
          <a href="/">Study Abroad</a>
        </div>

      )} */}
      {mobileMenu && (

  <div className="mobile-menu">

    {/* TOP SELECT */}
    <div className="mobile-menu-top">

      <select className="mobile-stream-select">

        <option>Select Stream</option>

        <option>MBA</option>
        <option>Engineering</option>
        <option>Medical</option>
        <option>IT & Software</option>
        <option>Design</option>

      </select>

      <p>
        Eg. Engineering, MBA, Medical, IT & Software; etc
      </p>

    </div>

    {/* MENU LINKS */}

    {/* {Object.keys(dropdownData).map((item) => (

      <Link
        key={item}
        to="/"
        onClick={() => setMobileMenu(false)}
      >
        {item}
      </Link>

    ))} */}

{/* MOBILE DROPDOWN MENU */}

{Object.keys(dropdownData).map((item) => (

  <div
    key={item}
    className="mobile-menu-item"
  >

    {/* MAIN TITLE */}

    <div
      className="mobile-main-link"
      onClick={() =>
        setMobileOpen(
          mobileOpen === item ? null : item
        )
      }
    >

      <span>{item}</span>

      <ChevronDown
        size={18}
        className={
          mobileOpen === item
            ? "mobile-arrow rotate"
            : "mobile-arrow"
        }
      />

    </div>

    {/* SUBMENU */}

    {mobileOpen === item && (

      <div className="mobile-submenu">

        {Object.entries(dropdownData[item]).map(
          ([category, links]) => (

            <div
              key={category}
              className="mobile-sub-section"
            >

              <h4>{category}</h4>

              {links.map((link) => (

                <Link
                  key={link}
                  to={`/course/${link
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}

                 onClick={() => {

  setMobileMenu(false);

  document.body.classList.remove("menu-open");

}}

                >
                  {link}
                </Link>

              ))}

            </div>

          )
        )}

      </div>

    )}

  </div>

))}



  </div>

)}

    </>
  );
}














// // About.jsx

// import React from "react";
// import "../styles/About.css";

// const About = () => {
//   return (
//     <section className="about-section">
//       <div className="about-container">

//         <div className="about-image">
//           <img
//             src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
//             alt="about"
//           />
//         </div>

//         <div className="about-content">
//           <span className="about-tag">ABOUT US</span>

//           <h1>
//             We Build Creative &
//             <br />
//             Modern Digital Solutions
//           </h1>

//           <p>
//             We help businesses grow with powerful websites,
//             modern UI/UX designs, and scalable digital products.
//             Our team focuses on creativity, performance, and
//             user experience.
//           </p>

//           <div className="about-features">

//             <div className="feature-card">
//               <h3>10+</h3>
//               <p>Years Experience</p>
//             </div>

//             <div className="feature-card">
//               <h3>500+</h3>
//               <p>Projects Completed</p>
//             </div>

//             <div className="feature-card">
//               <h3>100%</h3>
//               <p>Client Satisfaction</p>
//             </div>

//           </div>

//           <button className="about-btn">
//             Learn More
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default About;














import React from "react";
import "../styles/About.css";

export default function About() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT — Image */}
        <div className="about-image">
          <img
           src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
           alt="about"   
          />
        </div>

        {/* RIGHT — Content */}
        <div className="about-content">
          <span className="about-tag">ABOUT SHIKSHA.COM</span>

          <h1>About shiksha.com</h1>

          <p>
            Shiksha.com is a one-stop-solution making course and college selection easy for students
            looking to pursue undergraduate (UG) and postgraduate (PG) courses in India and abroad
            (www.shiksha.com/studyabroad); also accessible to users on the move through the website's
            mobile site. Launched in 2008, Shiksha.com belongs to Info Edge (India) Ltd, the owner of
            established brands like Naukri.com, 99acres, Jeevansathi, among several others.
          </p>

          <p>
            Shiksha.com is a repository of reliable and authentic information for over 60,000+
            institutions, 3,75,000+ plus courses and has a registered data base of more than 10+
            million students since its inception. We offer specific information for students interested
            in UG/PG courses and colleges across the most popular educational streams – Management;
            Science & Engineering; Banking & Finance; Information Technology; Animation, VFX, Gaming
            & Comics; Hospitality, Aviation & Tourism; Media, Films & Mass Communication; Design;
            Medicine, Beauty & Health Care; Retail; Arts, Law, Languages & Teaching; and Test
            Preparation.
          </p>

          <p>
            Education seekers get a personalised experience on our site, based on educational
            background and career interest, enabling them to make well informed course and college
            decisions. The decision making is empowered with easy access to detailed information on
            career choices, courses, exams, colleges, admission criteria, eligibility, fees, placement
            statistics, rankings, reviews, scholarships, latest updates etc. as well as by interacting
            with other Shiksha users, experts, current students in colleges and alumni groups.
          </p>

          <p>
            With a strong brand pedigree, Shiksha offers its users the unique privilege of customised
            tools like Alumni Employment Statistics that includes salary data powered by Naukri.com.
            We have several student oriented products and tools like Shiksha News portal, Common
            Application Form, College Compare, Alumni Employment Stats, Campus Ambassador Program,
            College Reviews, College Predictors, MyShortlist and Ask and Answer.
          </p>

          {/* Stats cards */}
          <div className="about-features">
            <div className="feature-card">
              <h3>60,000+</h3>
              <p>Institutions</p>
            </div>
            <div className="feature-card">
              <h3>3,75,000+</h3>
              <p>Courses</p>
            </div>
            <div className="feature-card">
              <h3>10M+</h3>
              <p>Students Registered</p>
            </div>
          </div>

          <button className="about-btn">Explore Colleges</button>
        </div>

      </div>
    </section>
  );
}
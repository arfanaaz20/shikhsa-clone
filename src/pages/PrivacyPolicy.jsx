// PrivacyPolicy.jsx

import React from "react";
import "../styles/PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <section className="privacy-page">

      {/* ── HERO ── */}
      <div className="privacy-hero">
        <div className="privacy-hero-badge">Legal</div>
        <h1>Website Privacy Policy</h1>
        <p>
          <strong>Skill Hub Pvt. Ltd.</strong> (referred to as{" "}
          <strong>"We," "Us," "Our Company," or "Skill Hub"</strong>) and
          our affiliated entities are fully committed to safeguarding your
          digital privacy. This policy explains how we collect, use, store,
          manage, and protect your personally identifiable information when
          you interact with our platform.
        </p>
        <p className="privacy-hero-sub">
          This Policy is integrated with our{" "}
          <a href="/website-usage-policy">Website Usage Policy</a> and applies
          to all users who register, sign up, or whose information we receive
          in connection with providing our services.
        </p>
      </div>

      {/* ── PERSONAL DATA INTRO ── */}
      <div className="privacy-intro-band">
        <div className="privacy-intro-inner">
          <h3>What is Personal Data?</h3>
          <p>
            Personal Data (PD) refers to any information that can identify an
            individual, directly or indirectly. This may include:
          </p>
          <ul className="privacy-intro-list">
            <li>Name, email address, mobile number</li>
            <li>Location data and device identifiers</li>
            <li>Educational background and preferences</li>
            <li>Documents submitted for services (e.g., transcripts)</li>
            <li>Any information defined as Personal Data under applicable law</li>
          </ul>
          <p className="privacy-intro-note">
            We do not intentionally collect biometric, health, or sensitive
            personal information unless required for verification or service
            delivery.
          </p>
        </div>
      </div>

      {/* ── CARDS ── */}
      <div className="privacy-container">

        {/* 2 */}
        <div className="privacy-card">
          <div className="privacy-card-number">02</div>
          <h2>Core Operational Purpose</h2>
          <p>
            The Platform functions as a comprehensive resource for students
            exploring colleges, courses, entrance exams, and study-abroad
            opportunities. We process Personal Data to:
          </p>
          <ul className="privacy-list">
            <li>
              Connect prospective students with colleges, coaching centres,
              and educational partners.
            </li>
            <li>
              Provide personalised recommendations, search results, and
              content.
            </li>
            <li>
              Facilitate application processing, including domestic and
              international admissions.
            </li>
          </ul>
          <div className="privacy-highlight-box">
            <strong>Important:</strong> Your contactable information is shared
            with colleges or institutions only if you have actively expressed
            interest in them or they have shortlisted you as a viable candidate.
          </div>
        </div>

        {/* 3 */}
        <div className="privacy-card">
          <div className="privacy-card-number">03</div>
          <h2>Data Collection Methods</h2>
          <p>
            We gather information about you and your usage to continually
            enhance our services. Data is collected in the following ways:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>Account Registration:</strong> When creating or updating
              an account, we request your full name, email address, and contact
              telephone number.
            </li>
            <li>
              <strong>Profile Enhancement:</strong> We may collect academic
              history, professional experience, and date of birth to offer
              specialised services.
            </li>
            <li>
              <strong>Usage and Location Data:</strong> We track how you
              interact with our services, collecting technical information and
              location details to understand preferences.
            </li>
            <li>
              <strong>Study Abroad Services:</strong> For international
              application assistance, we may require documents such as
              transcripts or bank statements.
            </li>
            <li>
              <strong>Communication Records:</strong> When you communicate with
              Skill Hub or use platform features, we log information regarding
              that communication.
            </li>
          </ul>
        </div>

        {/* 4 */}
        <div className="privacy-card">
          <div className="privacy-card-number">04</div>
          <h2>How We Process Personal Data</h2>
          <p>
            Skill Hub utilises your Personal Data for the following legitimate
            business activities:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>Service Optimisation:</strong> Using cookies and similar
              technologies to improve site performance and user experience.
            </li>
            <li>
              <strong>Content Customisation:</strong> Analysing your activity
              to deliver personalised search results and targeted offers.
            </li>
            <li>
              <strong>Communication:</strong> Sending necessary alerts and
              promotional newsletters (manageable in account settings).
            </li>
            <li>
              <strong>Product Improvement:</strong> Conducting internal market
              research and surveys to enhance our offerings.
            </li>
            <li>
              <strong>Security &amp; Legal Compliance:</strong> Processing data
              for fraud prevention, identity verification, and compliance.
            </li>
            <li>
              <strong>Dispute Resolution:</strong> Data may be used to
              establish, exercise, or defend our legal rights.
            </li>
          </ul>
        </div>

        {/* 5 */}
        <div className="privacy-card">
          <div className="privacy-card-number">05</div>
          <h2>Cookies and Tracking Technologies</h2>
          <p>
            Our web pages employ cookies and other tracking methods. A cookie
            is a small text file used to collect data about website activity.
            These technologies help us recall your previous preferences.
          </p>
          <p>
            Most browsers allow you to manage your cookie settings. You can
            choose to be notified when a cookie is received or block them
            entirely.
          </p>
          <div className="privacy-highlight-box privacy-highlight-warn">
            <strong>Be Aware:</strong> Blocking cookies may require you to
            re-enter login details and could impair the functionality of some
            site features.
          </div>
          <p>
            Tracking tools may log technical information such as IP addresses,
            browser types, operating systems, click paths, and access times.
            Refer to our dedicated <strong>Cookie Policy</strong> for full
            details.
          </p>
        </div>

        {/* 6 */}
        <div className="privacy-card">
          <div className="privacy-card-number">06</div>
          <h2>Third-Party Collaboration and Data Transfer</h2>
          <p>
            We work with third-party service providers and partners to support
            various functionalities on Skill Hub. We may share necessary
            information, including Personal Data, with these partners solely to
            enable them to deliver services on our behalf. All such partners
            operate under strict confidentiality agreements and must follow
            data protection standards equivalent to ours.
          </p>
          <p>
            We do not transfer your Personal Data to third parties without your
            explicit consent, unless required to provide the requested services
            or for mandatory legal compliance.
          </p>
          <div className="privacy-highlight-box">
            <strong>International Transfers:</strong> When you engage with
            Skill Hub, your information may be transferred to or stored in
            locations outside of India for the purposes described herein. All
            such transfers are governed by standard data protection clauses.
          </div>
        </div>

        {/* 7 */}
        <div className="privacy-card">
          <div className="privacy-card-number">07</div>
          <h2>Minimum Age Requirement</h2>
          <p>
            To use the Platform, you must be of the minimum age as specified
            below, or older:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>European Union Residents:</strong> The minimum age is 16
              years. If local laws mandate an older age, that older age applies.
            </li>
            <li>
              <strong>All Other Jurisdictions:</strong> If you are under 18
              years old or the age of majority in your region, you must access
              Skill Hub under the direct supervision of a parent, legal
              guardian, or responsible adult.
            </li>
          </ul>
        </div>

        {/* 8 */}
        <div className="privacy-card">
          <div className="privacy-card-number">08</div>
          <h2>Data Sharing Practices</h2>
          <p>
            Access to your Personal Data is restricted to employees who require
            it to perform their job functions. Skill Hub does not rent, sell,
            or trade your Personal Data with unaffiliated companies, except:
          </p>
          <ul className="privacy-list">
            <li>
              <strong>With Your Consent:</strong> When you have given us
              explicit permission.
            </li>
            <li>
              <strong>For Requested Services:</strong> To deliver the specific
              products or services you have requested.
            </li>
            <li>
              <strong>Trusted Partners:</strong> Verified partners who help us
              deliver communication, analytics, or support services under strict
              confidentiality obligations.
            </li>
            <li>
              <strong>Legal Mandates:</strong> In response to court orders or
              as required by law.
            </li>
            <li>
              <strong>Safety/Security:</strong> When necessary to investigate
              fraud or prevent illegal activity.
            </li>
            <li>
              <strong>Corporate Transition:</strong> In the event Skill Hub is
              acquired by or merges with another entity.
            </li>
            <li>
              <strong>Educational Institutions:</strong> We share information
              with colleges based on your expressed interest or application
              behaviour.
            </li>
          </ul>
        </div>

        {/* 9 */}
        <div className="privacy-card">
          <div className="privacy-card-number">09</div>
          <h2>Data Retention Policy</h2>
          <p>
            Your Personal Data will be retained by Skill Hub only for the
            duration necessary to fulfil the purposes for which it was
            collected, in line with our legal, regulatory, contractual, or
            statutory obligations. Once the retention period expires, your data
            will be securely archived or fully anonymised/deleted.
          </p>
          <div className="privacy-highlight-box">
            <strong>Study Abroad Documentation:</strong> Sensitive documents
            submitted for international application services are retained only
            for the duration of service processing and are securely deleted
            afterwards unless legal retention is mandatory.
          </div>
        </div>

        {/* 10 */}
        <div className="privacy-card">
          <div className="privacy-card-number">10</div>
          <h2>Your Privacy Rights</h2>
          <p>
            Under applicable laws (such as GDPR), you may have the right to
            exercise certain controls over your Personal Data:
          </p>
          <div className="privacy-rights-grid">
            <div className="privacy-right-item">
              <span className="privacy-right-icon">👁️</span>
              <strong>Access</strong>
              <p>Request a copy of the data we hold about you.</p>
            </div>
            <div className="privacy-right-item">
              <span className="privacy-right-icon">✏️</span>
              <strong>Rectification</strong>
              <p>Correct or update inaccurate Personal Data.</p>
            </div>
            <div className="privacy-right-item">
              <span className="privacy-right-icon">🗑️</span>
              <strong>Erasure</strong>
              <p>Request deletion of your Personal Data.</p>
            </div>
            <div className="privacy-right-item">
              <span className="privacy-right-icon">🔒</span>
              <strong>Restriction</strong>
              <p>Limit how we process your data.</p>
            </div>
            <div className="privacy-right-item">
              <span className="privacy-right-icon">📦</span>
              <strong>Portability</strong>
              <p>Receive your data in a structured, usable format.</p>
            </div>
            <div className="privacy-right-item">
              <span className="privacy-right-icon">↩️</span>
              <strong>Withdraw Consent</strong>
              <p>Revoke consent where it was the legal basis.</p>
            </div>
          </div>
          <div className="privacy-highlight-box" style={{ marginTop: "20px" }}>
            <strong>TRAI/DLT Compliance:</strong> By registering with us, you
            explicitly consent to receive communications from Skill Hub via
            phone calls, SMS, WhatsApp, or email — even if your number is
            registered under DND/NCPR, as permitted under TRAI regulations.
            This consent remains valid for 365 days from registration and may
            be withdrawn at any time by contacting us.
          </div>
        </div>

        {/* 11 */}
        <div className="privacy-card">
          <div className="privacy-card-number">11</div>
          <h2>Data Security and Confidentiality</h2>
          <p>
            We are deeply committed to the security of your Personal Data.
            Skill Hub employs robust physical, electronic, and procedural
            safeguards in compliance with Indian law (including the Information
            Technology Act, 2000) and global best practices. We ensure that
            our external service providers also adhere to stringent security
            standards.
          </p>
          <p>
            Only authorised personnel with a legitimate business requirement
            are granted access to Personal Data. All employees are trained on
            confidentiality and data protection obligations.
          </p>
        </div>

        {/* 12 */}
        <div className="privacy-card">
          <div className="privacy-card-number">12</div>
          <h2>Social Media Interactions</h2>
          <p>
            Skill Hub maintains official accounts on various social media
            platforms to inform, support, and engage with our users. We
            monitor posts and comments to improve our services.
          </p>
          <div className="privacy-highlight-box privacy-highlight-warn">
            <strong>Please Note:</strong> You must never use social media
            channels to communicate sensitive Personal Data, including special
            categories of data (e.g., health data, criminal records) or any
            information that is excessive, offensive, or inappropriate. Skill
            Hub is only responsible for information posted by our authorised
            employees.
          </div>
        </div>

        {/* 13 */}
        <div className="privacy-card">
          <div className="privacy-card-number">13</div>
          <h2>Policy Amendments</h2>
          <p>
            We may update or modify this Privacy Policy at any time to reflect
            changes in legal requirements, service offerings, or operational
            processes. Any changes will become effective immediately upon
            posting the revised policy. We encourage you to review this page
            periodically to stay informed of any updates.
          </p>
        </div>

        {/* 14 */}
        <div className="privacy-card">
          <div className="privacy-card-number">14</div>
          <h2>Disclaimer</h2>
          <p>
            Skill Hub is not liable for any loss or damage arising from the
            inadvertent or unauthorised disclosure of user account information,
            including financial details (as we do not store credit/debit card
            details).
          </p>
          <p>
            Any Personal Data you voluntarily provide outside of the mandatory
            fields requested by Skill Hub is considered a willful and
            intentional disclosure, and we bear no liability for any subsequent
            breach related to that self-furnished information.
          </p>
          <p>
            Skill Hub is <strong>not affiliated with or endorsed by any
            government organisation.</strong> We source information about
            colleges and exams from their respective official websites and
            strive for accuracy.
          </p>
        </div>

        {/* 15 — Contact */}
        <div className="privacy-card privacy-contact-card">
          <div className="privacy-card-number">15</div>
          <h2>Contact Information</h2>
          <p>
            For any questions, concerns, or requests regarding this Privacy
            Policy or the protection of your Personal Data, please contact:
          </p>
          <div className="privacy-contact-box">
            <p><strong>Skill Hub Pvt. Ltd.</strong></p>
            <p>Your Office Address, City, State – 000000</p>
            <p>
              Email:{" "}
              <a href="mailto:contact@skillhub.com">contact@skillhub.com</a>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PrivacyPolicy;
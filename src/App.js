import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Account from "./pages/Account";
import Footer from "./Components/Footer";

/* COURSE PAGE */
import CoursePage from "./pages/CoursePage";

/* APPLY PAGE */
import ApplyPage from "./pages/ApplyPage";

import ComparePage from "./pages/ComparePage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import Careers from "./pages/Careers";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Footer />
            </>
          }
        />

        {/* ACCOUNT PAGE */}
        <Route
          path="/account"
          element={<Account />}
        />

        {/* COURSE PAGE */}
        <Route
          path="/course/:slug"
          element={<CoursePage />}
        />

        {/* APPLY PAGE */}
        <Route
          path="/apply"
          element={<ApplyPage />}
        />

        {/* COMPARE PAGE */}
        <Route
          path="/compare"
          element={<ComparePage />}
        />

        {/* ABOUT PAGE */}
        <Route
          path="/about"
          element={<About />}
        />

        {/* CONTACT PAGE */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* PRIVACY POLICY PAGE */}
        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        {/* TERMS AND CONDITIONS PAGE */}
        <Route
          path="/terms-conditions"
          element={<TermsConditions />}
        />

        {/* CAREERS PAGE */}
        <Route
          path="/careers"
          element={<Careers />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
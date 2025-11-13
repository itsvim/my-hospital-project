import React from "react";
import { Link } from 'react-router-dom';
import "./RegisterComplaint.css";

const RegisterComplaint = () => {
  // Allow only characters for name
  const handleCharKeyPress = (e) => {
    if (!/[a-zA-Z\s]/.test(e.key)) {
      e.preventDefault();
    }
  };

  // Allow only numbers for mobile
  const handleNumberKeyPress = (e) => {
    if (!/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className="body_container">
      <div className="page-wrap">
        {/* Header */}
        <div className="header">
          <div className="container">
            <div className="row">
              <div className="col-5 logo-container">
                <div className="logo-part-1">
                  <Link to="/" title="Health Care">
                    <img
                      src={require("../../assets/mlogo.PNG")}
                      height={80}
                      alt="Health Care"
                      title="Health Care"
                    />
                  </Link>
                </div>
                <div className="logo-part-2 logo-part-172"></div>
              </div>
              <div className="col-7 navigation-container" id="navigation">
                <div id="cssmenu">
                  <div id="menu-line" style={{ width: 50, left: 0 }} />
                  <div id="menu-button">&nbsp;</div>
                  <ul className="fright">
                    <li>
                      <Link to="/dashboard" className="active" title="Home">Home</Link>
                    </li>
                    <li>
                      <Link to="/about" title="About">About</Link>
                    </li>
                    <li>
                      <Link to="/hospital-monitoring" title="HospitalMonitoring">Reports</Link>
                    </li>
                    <li>
                      <Link to="/feedback" title="FeedbackComplaintsSummary">Feedback</Link>
                    </li>
                    <li>
                      <Link to="/contact" title="Contact Us">Contact Us</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <div className="col-12 mar-top-15" />
              </div>
            </div>
          </div>
        </div>
        {/* Complaint Navigation Bar */}
        <div className="container">
          <div className="row">
            <div className="col-12">
              <ul className="complaint-bar">
                <li className="active">
                  <Link to="/register-complaint">Register a Complaint</Link>
                </li>
                <li>
                  <Link to="/complaint-status">Complaint Status</Link>
                </li>
                <li>
                  <Link to="/customer-feedback-for-registered-complaints">
                    Customer Feedback for Registered Complaints
                  </Link>
                </li>
                <li>
                  <Link to="/feedback">Customer Feedback</Link>
                </li>
              </ul>
            </div>
          </div>
          {/* Breadcrumb */}
          <div className="row">
            <div className="col-12">
              <h4>Register a Complaint</h4>
            </div>
            <div className="col-12 breadcrump">
              <ul>
                <li>
                  <Link to="/" className="icon-home">Home</Link>
                </li>
                <li>Register a Complaint</li>
              </ul>
            </div>
          </div>
          {/* Complaint Form */}
          <div className="row">
            <div className="col-6 general-form">
              <form autoComplete="off">
                <div className="row">
                  <div className="col-6">
                    <div className="form-group">
                      <label className="control-label">
                        Name <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        maxLength={75}
                        onKeyPress={handleCharKeyPress}
                        aria-describedby="nameHelp"
                      />
                      <div
                        id="nameHelp"
                        role="alert"
                        aria-atomic="true"
                        aria-live="polite"
                        className="ui-message"
                      />
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="form-group">
                      <label className="control-label">
                        Mobile Number <span className="required">*</span>
                      </label>
                      <input
                        className="form-control"
                        value="+91"
                        disabled
                        style={{
                          float: "left",
                          width: "20%",
                          textAlign: "center",
                        }}
                      />
                      <span style={{ float: "left", margin: "8px 5px" }}>-</span>
                      <input
                        type="text"
                        name="mobile"
                        className="form-control mobile-padd"
                        maxLength={10}
                        onKeyPress={handleNumberKeyPress}
                        style={{ width: "73%" }}
                        aria-describedby="mobileHelp"
                      />
                      <div
                        id="mobileHelp"
                        role="alert"
                        aria-atomic="true"
                        aria-live="polite"
                        className="ui-message"
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12">
                    <div className="form-group">
                      <label className="control-label">
                        Email <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        name="mail"
                        className="form-control"
                        maxLength={75}
                        aria-describedby="emailHelp"
                      />
                      <div
                        id="emailHelp"
                        role="alert"
                        aria-atomic="true"
                        aria-live="polite"
                        className="ui-message"
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                </div>
                <div className="row">
                  <div className="col-12">
                    <div className="form-group">
                      <label className="control-label">
                        Problem Description <span className="required">*</span>
                      </label>
                      <textarea
                        name="summary"
                        className="form-control"
                        cols={20}
                        rows={3}
                        maxLength={5000}
                        aria-required="true"
                        aria-multiline="true"
                        aria-describedby="summaryHelp"
                      />
                      <div
                        id="summaryHelp"
                        role="alert"
                        aria-atomic="true"
                        aria-live="polite"
                        className="ui-message"
                      />
                      <span>5000 Characters Remaining</span>
                    </div>
                  </div>
                </div>
                {/* Buttons */}
                <div className="row">
                  <div className="col-6">
                    <div className="form-group">
                      <button type="reset" className="btn grey">
                        Cancel
                      </button>
                      <button type="submit" className="btn green left-mspace">
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            {/* Instructions */}
            <div className="col-6 instruction-content">
              <div className="instruction-container">
                <div className="title">Instructions</div>
                <h6>
                  Provide your Related information to Register a Complaint
                </h6>
                <ul>
                  <li>Registered member can only raise a Complaint</li>
                  <li>
                    <span className="required">*</span> - Mentioned are required fields
                  </li>
                  <li>Enter Registered Mobile Number</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterComplaint;
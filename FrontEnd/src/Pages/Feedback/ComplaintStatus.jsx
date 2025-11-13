import React from "react";
import { Link } from 'react-router-dom';
import "./ComplaintStatus.css";

const ComplaintStatus = () => {
  // Handler for form submission (replace with your logic)
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your logic to get complaint status here
  };

  // Handler for input validation (alphanumeric only)
  const handleKeyPress = (e) => {
    const char = String.fromCharCode(e.which);
    if (!/[a-zA-Z0-9]/.test(char)) {
      e.preventDefault();
    }
  };

  return (
    <div className="body_container">
      <div className="page-wrap">
        {/* Header Navigation */}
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
        {/* Complaint Status Form */}
        <form className="complaint-status-form" onSubmit={handleSubmit} autoComplete="off">
          <div className="ui-panel ui-widget ui-widget-content ui-corner-all no-border">
            <div className="ui-panel-content ui-widget-content">
              <div className="inner-content-container" id="main-content">
                <div className="container">
                  <div className="row">
                    <div className="col-12">
                      <ul className="complaint-bar">
                        <li>
                          <Link to="/register-complaint">Register a Complaint</Link>
                        </li>
                        <li className="active">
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
                  <div className="row">
                    <div className="col-12">
                      <h4>Complaint Status</h4>
                    </div>
                    <div className="col-12 breadcrump">
                      <ul>
                        <li>
                          <Link to="/" className="icon-home">Home</Link>
                        </li>
                        <li>Complaint Status</li>
                      </ul>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-6 general-form">
                      <div className="ui-outputpanel ui-widget">
                        <div className="row">
                          <div className="col-12">
                            <div className="form-group">
                              <label className="control-label" htmlFor="complaintNumber">
                                Complaint Number
                                <span className="required">*</span>
                              </label>
                              <input
                                id="complaintNumber"
                                type="text"
                                name="complaintNumber"
                                className="form-control"
                                onKeyPress={handleKeyPress}
                                aria-describedby="complaintNumberHelp"
                              />
                              <div
                                id="complaintNumberHelp"
                                role="alert"
                                aria-atomic="true"
                                aria-live="polite"
                                style={{ color: "#b94a48" }}
                                className="ui-message"
                              />
                            </div>
                          </div>
                          <div className="col-12">
                            <p>
                              We have sent complaint number to registered mobile number
                            </p>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-12">
                            <div className="form-group">
                              <button
                                id="getComplaintStatus"
                                type="submit"
                                name="getComplaintStatus"
                                className="btn blue"
                              >
                                Get Complaint Status
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6 report-image-right">
                      <p>
                        <img
                          alt="img"
                          src={require("../../assets/FeedbackComplaints/status-bg.jpg")}
                          style={{ width: "100%", height: "auto" }}
                        />
                      </p>
                      <p>
                        You can enter your complaints, and our support team will contact you soon.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ComplaintStatus;
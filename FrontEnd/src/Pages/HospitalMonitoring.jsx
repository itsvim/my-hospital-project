import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import "./HospitalMonitoring.css";

// Header Component
const Header = () => (
  <div className="header">
    <div className="container">
      <div className="row">
        <div className="col-5 logo-container">
          <div className="logo-part-1">
            <Link to="/" title="Health Care">
              <img
                src={require("../assets/mlogo.PNG")}
                height={80}
                alt="Health Care"
                title="Health Care"
              />
            </Link>
          </div>
        </div>
        <div className="col-7 navigation-container" id="navigation">
          <div id="cssmenu">
            <div id="menu-line" className="menu-line" />
            <div id="menu-button">&nbsp;</div>
            <ul className="fright">
              <li>
                <Link to="/dashboard" className="active" title="Home">Home</Link>
              </li>
              <li className="has-sub">
                <span className="submenu-button" />
                <Link to="/about" className="nav-link" title="About">
                  About<span className="caret" />
                </Link>
              </li>
              <li>
                <Link to="/hospital-monitoring" title="HospitalMonitoring">Reports</Link>
              </li>
              <li>
                <Link to="/feedback" title="FeedbackComplaintsSummary">Feedback</Link>
              </li>
              <li>
                <Link to="/contact" style={{ paddingRight: 0 }} title="Contact Us">Contact Us</Link>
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
);

// StatsSummary Component
const StatsSummary = ({ totals, districtCount }) => (
  <div className="clear nfsa_status">
    <div className="pds-report-clm2 distcol">
      <div className="colwrapper">
        <h6>{districtCount}</h6>
        <p>DISTRICTS</p>
      </div>
    </div>
    <div className="pds-report-clm2 talukcol">
      <div className="colwrapper">
        <h6>{totals.hospitals}</h6>
        <p>HOSPITALS</p>
      </div>
    </div>
    <div className="pds-report-clm2 fpscol">
      <div className="colwrapper">
        <h6>{totals.emergency}</h6>
        <p>EMERGENCY CASES</p>
      </div>
    </div>
    <div className="pds-report-clm2 fcardcol">
      <div className="colwrapper">
        <h6>{totals.inpatient}</h6>
        <p>INPATIENT</p>
      </div>
    </div>
    <div className="pds-report-clm2 benefcol" style={{ borderRight: "1px solid #ddd" }}>
      <div className="colwrapper">
        <h6>{totals.outpatient}</h6>
        <p>OUTPATIENT</p>
      </div>
    </div>
  </div>
);

StatsSummary.propTypes = {
  totals: PropTypes.object.isRequired,
  districtCount: PropTypes.number.isRequired,
};

// DataTable Component
const DataTable = ({ stateData, totals }) => (
  <div className="table-container report-table table-overflow">
    <div className="ui-datatable ui-widget data-table">
      <div className="ui-datatable-tablewrapper">
        <table role="grid">
          <thead>
            <tr>
              <th>District Name</th>
              <th className="text-center">District Code</th>
              <th className="text-center">Number of Hospitals</th>
              <th className="text-center">Available Doctors</th>
              <th className="text-center">Available Nurses</th>
              <th className="text-center">Available Beds</th>
              <th className="text-center">ICU Beds Available</th>
              <th className="text-center">Inpatient Cases</th>
              <th className="text-center">Outpatient Cases</th>
              <th className="text-center">Emergency Cases</th>
            </tr>
          </thead>
          <tbody>
            {stateData.map((row, idx) => (
              <tr
                key={row.district}
                className={`ui-widget-content ${idx % 2 === 0 ? "ui-datatable-even odd" : "ui-datatable-odd even"}`}
              >
                <td>
                  <span className="ui-commandlink ui-widget" aria-label={row.district} title={row.district}>
                    {row.district}
                  </span>
                </td>
                <td className="text-center">{row.code}</td>
                <td className="text-center">{row.hospitals}</td>
                <td className="text-center">{row.doctors}</td>
                <td className="text-center">{row.nurses}</td>
                <td className="text-center">{row.beds}</td>
                <td className="text-center">{row.icuBeds}</td>
                <td className="text-center">{row.inpatient}</td>
                <td className="text-center">{row.outpatient}</td>
                <td className="text-center">{row.emergency}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="ui-state-default text-left" colSpan={2}>Total</td>
              <td className="ui-state-default text-center">{totals.hospitals}</td>
              <td className="ui-state-default text-center">{totals.doctors}</td>
              <td className="ui-state-default text-center">{totals.nurses}</td>
              <td className="ui-state-default text-center">{totals.beds}</td>
              <td className="ui-state-default text-center">{totals.icuBeds}</td>
              <td className="ui-state-default text-center">{totals.inpatient}</td>
              <td className="ui-state-default text-center">{totals.outpatient}</td>
              <td className="ui-state-default text-center">{totals.emergency}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </div>
);

DataTable.propTypes = {
  stateData: PropTypes.array.isRequired,
  totals: PropTypes.object.isRequired,
};

// Footer Component
const Footer = () => (
  <div className="hospital-monitoring site-footer">
    <div className="footer-links-container clearfix">
      <div className="container clearfix">
        <div className="row">
          {/* ...existing footer columns... */}
        </div>
      </div>
      <div className="footer-copyright clearfix">
        <div className="row">
          <div className="col-9 copyrht_txt">
            <div className="ssl-img-container" style={{ textAlign: "center", width: "100%" }}>
              Copyright © 2025 Smart Health
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="clearfix" />
  </div>
);

// Main Component
const HospitalMonitoring = () => {
  const [stateData, setStateData] = useState([]);
  const [totals, setTotals] = useState({
    hospitals: 0, doctors: 0, nurses: 0, beds: 0,
    icuBeds: 0, inpatient: 0, outpatient: 0, emergency: 0,
  });

  useEffect(() => {
    fetch("/hospitalData.json")
      .then(res => res.json())
      .then(data => {
        setStateData(data);
        setTotals(data.reduce(
          (acc, row) => ({
            hospitals: acc.hospitals + row.hospitals,
            doctors: acc.doctors + row.doctors,
            nurses: acc.nurses + row.nurses,
            beds: acc.beds + row.beds,
            icuBeds: acc.icuBeds + row.icuBeds,
            inpatient: acc.inpatient + row.inpatient,
            outpatient: acc.outpatient + row.outpatient,
            emergency: acc.emergency + row.emergency,
          }),
          {
            hospitals: 0, doctors: 0, nurses: 0, beds: 0,
            icuBeds: 0, inpatient: 0, outpatient: 0, emergency: 0,
          }
        ));
      });
  }, []);

  return (
    <div className="body_container">
      <div className="hospital-monitoring page-wrap">
        <Header />
        <div className="inner-content-container pds-reports" id="main-content">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h4>HOSPITAL MONITORING REPORT</h4>
              </div>
            </div>
            <StatsSummary totals={totals} districtCount={stateData.length} />
            <h4 className="color-black">State Information</h4>
            <DataTable stateData={stateData} totals={totals} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalMonitoring;
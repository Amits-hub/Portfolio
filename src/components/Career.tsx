import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&amp;</span>
          <br /> achievements
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech CSE (Data Science)</h4>
                <h5>Dayananda Sagar University</h5>
              </div>
              <h3>2023–27</h3>
            </div>
            <p>
              Sep 2023 – Jun 2027 • CGPA: 8.48. Coursework: Data Structures &amp;
              Algorithms, DBMS, Software Engineering, Operating Systems, and
              Computer Networks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Smart India Hackathon 2025</h4>
                <h5>Team Lead, MindKind • DSU &amp; Nationals</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              1st Place at Smart India Hackathon 2025 Internal (DSU) and Top 6
              Nationally at the SIH 2025 National Finals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Hackathons &amp; Challenges</h4>
                <h5>Unisys &amp; Microsoft Bhasha Bandhu</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Top 15 Shortlisted in the Unisys Innovation Challenge and
              Participant in the Microsoft Bhasha Bandhu Hackathon.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>OCI Data Science Professional</h4>
                <h5>Oracle Cloud Infrastructure</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Certified Oracle Cloud Infrastructure 2025 Data Science
              Professional, applying cloud-scale pipelines and ML workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

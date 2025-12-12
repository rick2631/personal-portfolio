import "./index.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Richard Zamora</h1>
        <h2>Junior Data Analyst</h2>
        <p>
          Data analysis focused on operational efficiency and business insights.
        </p>
      </header>
    <section className="about">
        <h3>About Me</h3>
        <p>
          I am a junior data analyst in training, building practical projects that focus on data cleaning, exploratory analysis, and clear communication of insights. I work with R (tidyverse), spreadsheets, and basic SQL to turn raw data into actionable findings.
        </p>
      </section>
<div className="project-card">
  <h4>Operational Data Analysis – Volve Oil Field</h4>

  <p>
    End-to-end analysis of real operational oil & gas production data
    to identify efficiency patterns, production decline trends, and
    water cut behavior using the Google Data Analytics framework.
  </p>

  <ul>
    <li><strong>Tools:</strong> R, RStudio, tidyverse</li>
    <li><strong>Skills:</strong> Data cleaning, aggregation, EDA, visualization</li>
    <li><strong>Dataset:</strong> Equinor Volve Field (Kaggle)</li>
  </ul>

<p>
  <a
    href="https://raw.githubusercontent.com/rick2631/volve-production-analysis/main/report/Google_Data_Analytics_Capstone_Volve_Final.pdf"
    target="_blank"
    rel="noreferrer"
  >
    View analysis (PDF)
  </a>

  {" | "}

  <a
    href="https://github.com/rick2631/volve-production-analysis"
    target="_blank"
    rel="noreferrer"
  >
    View code (GitHub)
  </a>
</p>


</div>
<section className="skills">
  <h3>Skills & Tools</h3>

  <ul>
    <li>Data Analysis: Cleaning, EDA, Aggregation</li>
    <li>Programming: R, basic SQL</li>
    <li>Visualization: ggplot2</li>
    <li>Tools: RStudio, GitHub, Excel</li>
    <li>Frameworks: Google Data Analytics (Ask–Prepare–Process–Analyze–Share–Act)</li>
  </ul>
</section>

      <section className="contact">
        <h3>Contact</h3>
        <p>Email: richardamora1879@gmail.com</p>
        <a
    href="#"https://www.linkedin.com/in/richard-zamora2631🔗
    target="_blank"
    rel="noreferrer"
  >
    View code (LinkedIn)
  </a>
       
      </section>
    </div>
  );
}

export default App;


"use client";

import { useEffect, useMemo, useState } from "react";
import { Mail, Phone, MapPin, Download, Sun, Moon, Github, Linkedin, BriefcaseBusiness, ChartNoAxesCombined, Database, BrainCircuit, ArrowUpRight, Send, BookOpen, Code } from "lucide-react";

type Tab = "About" | "Resume" | "Portfolio" | "Blog" | "Contact";
const tabs: Tab[] = ["About","Resume","Portfolio","Blog","Contact"];

const projects = [
  {title:"Labour Market & Demand Forecasting Analysis",category:"Analytics",impact:"Labour market intelligence",description:"Integrated employment records with web-scraped vacancy data to study labour-market demand and trends. Presented findings through interactive dashboards to support evidence-based planning.",stack:["Python","SQL","Tableau","Web Scraping","Market Research"]},
  {title:"Automated Text & Sentiment Classification",category:"Machine Learning",impact:"100K+ user comments",description:"Applied Python and natural-language processing to structure and classify a large collection of user comments, identifying behavioural patterns and feedback trends.",stack:["Python","NLP","Pandas","Text Classification"]},
  {title:"Predictive Modelling & Explainability",category:"Machine Learning",impact:"Interpretable classification",description:"Built classification models and used SHAP-based explainability to examine the factors influencing model predictions.",stack:["Python","Scikit-learn","SHAP","Model Evaluation"]},
  {title:"Service Performance & BI Reporting",category:"Business Intelligence",impact:"Public-sector service insights",description:"Designed Tableau and Power BI reporting to monitor service performance, surface operational patterns and support management decision-making.",stack:["Tableau","Power BI","KPI Design","Data Quality"]}
];

const experience = [
  {date:"Jan 2022 — Present",role:"Leading Data & Business Analyst",org:"State Employment Agency · Digital Solutions Department",points:["Develop dashboards and analytical reports in Tableau and Power BI to support service performance monitoring and strategic decisions.","Conduct labour-market research for initiatives including the Graduate Employment Ranking and Occupational Atlas, using web-scraped vacancy data.","Support the World Bank-supported Self-Employment Project through performance monitoring, operational risk assessment and API data-accuracy checks.","Map and improve business workflows using BPMN; contribute to data quality and access governance across MEIS."]},
  {date:"Aug 2025 — Apr 2026",role:"Data Annotator · Freelance",org:"RWS",points:["Evaluated and structured large text and multimedia datasets against quality benchmarks.","Supported validation workflows focused on model accuracy and analytical reliability in a remote agile environment."]},
  {date:"Nov 2016 — Dec 2021",role:"Data Specialist",org:"Avromed Company",points:["Analysed demand and inventory data supporting pharmacy orders across a nationwide network.","Prepared Excel reporting for stock forecasting, shortage prevention, procurement and financial planning.","Monitored critical stock thresholds to support operational continuity."]}
];

const skillGroups = [
  {name:"Data & Programming",items:["Oracle SQL","Python","Pandas","NumPy","Advanced Excel","Google Sheets","API Data Integration"]},
  {name:"Business Intelligence",items:["Tableau","Power BI","Dashboard Design","KPI Tracking","Data Storytelling","Executive Reporting"]},
  {name:"Analytics & Methods",items:["Market Research","Trend Analysis","Forecasting","Classification","NLP","SHAP Explainability","Risk Assessment"]},
  {name:"Process & Collaboration",items:["BPMN","Workflow Mapping","Data Governance","Stakeholder Management","Feasibility Analysis"]}
];

export default function Home(){
  const [tab,setTab]=useState<Tab>("About");
  const [filter,setFilter]=useState("All");
  const [dark,setDark]=useState(true);
  const [sent,setSent]=useState(false);
  useEffect(()=>{const saved=localStorage.getItem("theme");const isDark=saved!=="light";setDark(isDark);document.documentElement.classList.toggle("light",!isDark)},[]);
  const changeTheme=()=>{const next=!dark;setDark(next);localStorage.setItem("theme",next?"dark":"light");document.documentElement.classList.toggle("light",!next)};
  const shown=useMemo(()=>filter==="All"?projects:projects.filter(p=>p.category===filter),[filter]);
  const submit=(e:React.FormEvent<HTMLFormElement>)=>{e.preventDefault();const data=new FormData(e.currentTarget);const subject=encodeURIComponent("Portfolio enquiry from "+String(data.get("name")));const body=encodeURIComponent("Name: "+data.get("name")+"\nEmail: "+data.get("email")+"\n\n"+data.get("message"));window.location.href="mailto:sevinjrrahimova@gmail.com?subject="+subject+"&body="+body;setSent(true)};
  return <main className="shell">
    <div className="topline"><span className="eyebrow">DATA · INSIGHT · IMPACT</span><button className="theme" onClick={changeTheme} aria-label="Toggle colour theme">{dark?<Sun size={17}/>:<Moon size={17}/>}</button></div>
    <div className="layout">
      <aside className="panel">
        <div className="avatar" aria-label="Sevinj Rahimova profile placeholder">SR</div>
        <h2 className="name">Sevinj Rahimova</h2>
        <div className="role">DATA ANALYST</div>
        <div className="rule"/>
        <div className="contact">
          <a className="contact-row" href="mailto:sevinjrrahimova@gmail.com"><span className="contact-icon"><Mail size={15}/></span><span>sevinjrrahimova@gmail.com</span></a>
          <a className="contact-row" href="tel:+994554610167"><span className="contact-icon"><Phone size={15}/></span><span>+994 55 461 01 67</span></a>
          <div className="contact-row"><span className="contact-icon"><MapPin size={15}/></span><span>Baku, Azerbaijan</span></div>
          <a className="contact-row" href="https://www.linkedin.com/in/sevinjrahimova/" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin size={15}/></span><span>linkedin.com/in/sevinjrahimova</span></a>
          <a className="contact-row" href="https://github.com/Sevinj-joy" target="_blank" rel="noreferrer"><span className="contact-icon"><Github size={15}/></span><span>GitHub profile</span></a>
          <a className="contact-row" href="https://www.kaggle.com/sevinjrahimova" target="_blank" rel="noreferrer"><span className="contact-icon"><Code size={15}/></span><span>Kaggle profile</span></a>
          <a className="contact-row" href="https://medium.com/@seva.rasul15" target="_blank" rel="noreferrer"><span className="contact-icon"><BookOpen size={15}/></span><span>Medium · Sevinj Rahimova</span></a>
        </div>
        <a className="cv" href="/cv.pdf" download><Download size={15}/> Download CV</a>
        <div className="socials" aria-label="Social profiles"><a href="https://github.com/Sevinj-joy" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/in/sevinjrahimova/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Linkedin size={18}/></a><a href="mailto:sevinjrrahimova@gmail.com" aria-label="Email" title="Email"><Mail size={18}/></a><a href="https://medium.com/@seva.rasul15" target="_blank" rel="noreferrer" aria-label="Medium" title="Medium"><BookOpen size={18}/></a><a href="https://www.kaggle.com/sevinjrahimova" target="_blank" rel="noreferrer" aria-label="Kaggle" title="Kaggle"><Code size={18}/></a></div>
      </aside>
      <section className="content">
        <nav className="nav" aria-label="Main navigation">{tabs.map(t=><button key={t} onClick={()=>setTab(t)} className={tab===t?"active":""}>{t}</button>)}</nav>
        <div className="page" key={tab}>
          {tab==="About"&&<>
            <div className="eyebrow">HELLO, I'M SEVINJ</div>
            <h1>Turning complex data<br/>into <span style={{color:"var(--accent)"}}>clear decisions.</span></h1>
            <p className="lead">Results-oriented Data & Business Analyst with nearly five years of experience in data analytics, business intelligence, labour-market research and digital service optimization, complemented by five years in operational and inventory data management. Oracle Database SQL Certified Associate (1Z0-071), with hands-on expertise in Oracle SQL, Python, Advanced Excel, Tableau and Power BI. Experienced in translating complex operational data into actionable insights, building management dashboards, assessing service performance and risks, and mapping business processes with BPMN. Also develops independent machine-learning and NLP projects, with a focus on model evaluation, explainability and responsible use of data.</p>
            <div className="section"><div className="section-title"><h2>What I Do</h2></div>
              <div className="cards">
                <article className="info-card"><div className="mini"><ChartNoAxesCombined size={19}/></div><h3>Data Analytics & BI</h3><p>Exploring datasets, defining meaningful KPIs and building clear Tableau and Power BI dashboards for decision-makers.</p></article>
                <article className="info-card"><div className="mini"><Database size={19}/></div><h3>Business & Market Analysis</h3><p>Connecting operational data, market signals and business needs to identify trends, risks and opportunities.</p></article>
                <article className="info-card"><div className="mini"><BriefcaseBusiness size={19}/></div><h3>Process Improvement</h3><p>Mapping workflows with BPMN, reviewing service journeys and helping teams improve data quality and delivery.</p></article>
                <article className="info-card"><div className="mini"><BrainCircuit size={19}/></div><h3>Applied Data Science</h3><p>Developing practical Python projects in text classification, predictive modelling and model explainability.</p></article>
              </div>
            </div>
            <div className="section"><div className="section-title"><h2>At a Glance</h2></div><div className="cards">
              <div className="info-card"><div className="mini">01 / EXPERIENCE</div><h3>10+ years across data & operations</h3><p>From inventory and operational analytics to business intelligence and digital services.</p></div>
              <div className="info-card"><div className="mini">02 / TOOLKIT</div><h3>SQL · Python · Tableau · Power BI</h3><p>Combining analytical thinking, visualisation and business context.</p></div>
            </div></div>
          </>}
          {tab==="Resume"&&<>
            <div className="eyebrow">CAREER PATH</div><h1>Resume</h1><p className="lead">Professional experience, education and the tools I use to solve analytical problems.</p>
            <div className="section"><div className="section-title"><h2>Experience</h2></div><div className="timeline">{experience.map(x=><article className="timeline-item" key={x.role}><div className="meta">{x.date}</div><h3>{x.role}</h3><p>{x.org}</p><ul className="clean">{x.points.map(p=><li key={p}>{p}</li>)}</ul></article>)}</div></div>
            <div className="section"><div className="section-title"><h2>Education</h2></div><div className="timeline">
              <article className="timeline-item"><div className="meta">2014 — 2016</div><h3>MSc · Software Engineering</h3><p>Azerbaijan Technical University</p></article>
              <article className="timeline-item"><div className="meta">2010 — 2014</div><h3>BSc · Mathematics & Computer Science</h3><p>Azerbaijan University of Teachers</p></article>
            </div></div>
            <div className="section"><div className="section-title"><h2>Technical Skills</h2></div>{skillGroups.map(g=><div className="skill-group" key={g.name}><strong>{g.name}</strong><div className="tags">{g.items.map(s=><span className="tag" key={s}>{s}</span>)}</div></div>)}</div>
            <div className="section"><div className="section-title"><h2>Certifications</h2></div><div className="cards">
              <div className="cert"><h3>Oracle Database SQL Certified Associate</h3><p>Oracle · 1Z0-071 · Nov 2026</p></div>
              <div className="cert"><h3>Google Data Analytics Professional Certificate</h3><p>Coursera · Oct 2025</p></div>
              <div className="cert"><h3>Data Science & Machine Learning Bootcamp</h3><p>Ingress Academy · 2024</p></div>
              <div className="cert"><h3>Backend Programming (Python)</h3><p>Pragmatech Education Center · 2022</p></div>
            </div></div>
            <div className="section"><div className="section-title"><h2>Languages</h2></div><div className="tags"><span className="tag">Azerbaijani · Native</span><span className="tag">English · Upper-Intermediate (B2)</span><span className="tag">Russian · Basic reading & comprehension</span></div></div>
          </>}
          {tab==="Portfolio"&&<>
            <div className="eyebrow">SELECTED WORK</div><h1>Portfolio</h1><p className="lead">A selection of analytics and applied data science projects. Project links can be added as repositories or case studies become public.</p>
            <div className="filters">{["All","Analytics","Business Intelligence","Machine Learning"].map(f=><button key={f} onClick={()=>setFilter(f)} className={filter===f?"active":""}>{f}</button>)}</div>
            <div className="cards">{shown.map(p=><article className="project" key={p.title}><div className="impact">{p.impact}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(s=><span className="tag" key={s}>{s}</span>)}</div></article>)}</div>
          </>}
          {tab==="Blog"&&<>
            <div className="eyebrow">NOTES & PERSPECTIVES</div><h1>Blog</h1><p className="lead">Writing on data quality, analytics, responsible AI and the practical lessons behind data projects.</p>
            <div className="cards">
              <article className="project"><div className="impact">Oct 17, 2025 · AI Ethics</div><h3>Why AI Ethics Entered Our Lives</h3><p>Exploring fairness, transparency, accountability and the real-world impact of AI-driven decisions.</p><a href="https://medium.com/@seva.rasul15/why-ai-ethics-entered-our-lives-5be64e165dd7" target="_blank" rel="noreferrer">Read article <ArrowUpRight size={14}/></a></article>
              <article className="project"><div className="impact">Oct 7, 2025 · Data Visualization</div><h3>Əgər Data danışsaydı, o rənglərlə danışardı</h3><p>How design principles, storytelling and visual form turn data into meaningful insights.</p><a href="https://medium.com/@seva.rasul15/%C9%99g%C9%99r-data-dan%C4%B1%C5%9Fsayd%C4%B1-o-r%C9%99ngl%C9%99rl%C9%99-dan%C4%B1%C5%9Fard%C4%B1-4e294b6b148b" target="_blank" rel="noreferrer">Read article <ArrowUpRight size={14}/></a></article>
              <article className="project"><div className="impact">Sep 1, 2025 · Data-Driven Decisions</div><h3>Data vs. Gut Instinct: Making Decisions in the Real World</h3><p>A look at combining analytical evidence with experience and intuition when making decisions.</p><a href="https://medium.com/@seva.rasul15/data-vs-gut-instinct-making-decisions-in-the-real-world-7be15f086afb" target="_blank" rel="noreferrer">Read article <ArrowUpRight size={14}/></a></article>
              <article className="project"><div className="impact">Jun 3, 2025 · Explainable AI</div><h3>Why Did My Model Predict That? SHAP Has the Answer</h3><p>An introduction to SHAP values and interpreting the features behind machine-learning predictions.</p><a href="https://medium.com/@seva.rasul15/why-did-my-model-predict-that-shap-has-the-answer-68aecdf85ef8" target="_blank" rel="noreferrer">Read article <ArrowUpRight size={14}/></a></article>
              <article className="project"><div className="impact">Apr 16, 2025 · Machine Learning</div><h3>Feature Engineering Explained: Simple Tricks, Big Impact</h3><p>Practical feature engineering techniques and why thoughtful data preparation matters for model performance.</p><a href="https://medium.com/@seva.rasul15/feature-engineering-explained-simple-tricks-big-impact-b45970bd9de6" target="_blank" rel="noreferrer">Read article <ArrowUpRight size={14}/></a></article>
              <article className="project"><div className="impact">Jan 15, 2025 · Model Evaluation</div><h3>Is 95% accuracy always enough?</h3><p>Why accuracy alone can hide poor performance on imbalanced datasets, and when other evaluation metrics matter.</p><a href="https://medium.com/@seva.rasul15/is-95-accuracy-always-enough-2ad637689511" target="_blank" rel="noreferrer">Read article <ArrowUpRight size={14}/></a></article>
              <article className="project"><div className="impact">Nov 14, 2024 · Statistics</div><h3>What is a P-Value?</h3><p>A beginner-friendly explanation of p-values, significance levels and hypothesis testing.</p><a href="https://medium.com/@seva.rasul15/what-is-a-p-value-a26ddc1780e4" target="_blank" rel="noreferrer">Read article <ArrowUpRight size={14}/></a></article>
            </div>
            <div className="section"><a href="https://medium.com/@seva.rasul15" target="_blank" rel="noreferrer">View all articles on Medium <ArrowUpRight size={14}/></a></div>
          </>}
          {tab==="Contact"&&<>
            <div className="eyebrow">LET'S CONNECT</div><h1>Have a project<br/>in mind?</h1><p className="lead">For opportunities, collaboration or a conversation about data and analytics, feel free to get in touch.</p>
            <div className="cards section">
              <a className="info-card" href="mailto:sevinjrrahimova@gmail.com"><div className="mini"><Mail size={18}/></div><h3>Email</h3><p>sevinjrrahimova@gmail.com</p></a>
              <a className="info-card" href="tel:+994554610167"><div className="mini"><Phone size={18}/></div><h3>Phone</h3><p>+994 55 461 01 67</p></a>
            </div>
            <form className="form" onSubmit={submit}><div className="form-row"><label>Your name<input name="name" required placeholder="Name"/></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"/></label></div><label>Message<textarea name="message" rows={5} required placeholder="Tell me a little about your enquiry..."/></label><button type="submit"><Send size={14} style={{display:"inline",marginRight:8}}/>{sent?"Open your email app":"Send message"}</button></form>
            <p className="lead" style={{fontSize:11,marginTop:10}}>The form opens your email app to send the message. A Formspree endpoint can be connected later for direct website submissions.</p>
          </>}
        </div>
        <footer className="footer">© {new Date().getFullYear()} Sevinj Rahimova · Built with care.</footer>
      </section>
    </div>
  </main>;
}
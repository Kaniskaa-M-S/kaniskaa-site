export default function Page() {
  return (
    <>
      {/* Header */}
      <header className="site-header">
        <div className="container nav">
          <div className="font-title">Kaniskaa</div>
          <nav style={{display:'flex',gap:'12px'}}>
            <a href="#work" className="btn">Work</a>
            <a href="#contact" className="btn">Contact</a>
            <a href="/resume.pdf" className="btn btn-primary">Resume</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="section">
          <div className="container">
            <h1 className="font-title">Kaniskaa Mohan Sangeetha</h1>
            <p className="lead" style={{maxWidth:'48rem'}}>
              I am Kaniskaa, currently working as a Research Assistant at Cornell Systems Engineering (Gao Labs)
              under Prof. Oliver Gao. An ECE grad from Cornell and an ASIC engineer, I love solving real-world
              problems with technology and mathematical modeling.
            </p>
            <div style={{marginTop:'16px', display:'flex', gap:'12px'}}>
              <a className="btn btn-primary" href="#work">Recent Works</a>
              <a className="btn" href="#contact">Contact</a>
            </div>
          </div>
        </section>

        {/* Recent Works */}
        <section id="work" className="section">
          <div className="container">
            <h2 className="font-title">Recent Works</h2>
            <div className="grid grid-3" style={{marginTop:'16px'}}>
              <article className="card">
                <h3 className="font-title" style={{marginTop:0}}>ASIC Design & Accelerators</h3>
                <p>Bitonic Sort accelerator, BDI cache compression, SRAM & ALU; RTL verification and tuning.</p>
              </article>
              <article className="card">
                <h3 className="font-title" style={{marginTop:0}}>ZEV Decision Intelligence Engine</h3>
                <p>System dynamics + Monte Carlo for EV adoption & siting insights; planner-ready scenarios.</p>
              </article>
              <article className="card">
                <h3 className="font-title" style={{marginTop:0}}>Campus Safety Prototype</h3>
                <p>Raspberry Pi device + GIS routing for safer paths and responsive alerts.</p>
              </article>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section" style={{background:'var(--sand)'}}>
          <div className="container">
            <h2 className="font-title">Contact me</h2>
            <a href="mailto:km2224@cornell.edu" className="btn" style={{marginTop:'8px'}}>km2224@cornell.edu</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container" style={{display:'flex',justifyContent:'space-between'}}>
          <span>© {new Date().getFullYear()} Kaniskaa Mohan Sangeetha</span>
          <span>
            <a href="mailto:km2224@cornell.edu">Email</a> ·{" "}
            <a href="https://www.linkedin.com/in/kaniskaa-ms/" target="_blank">LinkedIn</a>
          </span>
        </div>
      </footer>
    </>
  )
}

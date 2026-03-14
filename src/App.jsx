import { useMemo, useState } from 'react'

const links = [
  {
    title: 'Live Platform',
    emoji: '🌐',
    href: 'https://ecogranite.streamlit.app',
    description:
      'Explore the deployed dashboard with eco score outputs, trip analytics, charts, and AI coaching.',
    preview: 'https://www.google.com/s2/favicons?domain=ecogranite.streamlit.app&sz=128',
  },
  {
    title: 'GitHub Repository',
    emoji: '💻',
    href: 'https://github.com/elasrines/EcoGranite-FuelEfficiencyCoach/tree/main',
    description:
      'Browse the source code, analytics logic, dashboard implementation, and supporting project files.',
    preview: 'https://www.google.com/s2/favicons?domain=github.com&sz=128',
  },
  {
    title: 'Weekly & Monthly Updates',
    emoji: '📝',
    href: 'https://docs.google.com/document/d/1i2nGMdczQketJoSdZ07nO4apT52TPrFoXufwxPKZxLE/edit?tab=t.0#heading=h.xc9r866pz6tt',
    description:
      'Track milestones, progress logs, development notes, and project evolution over time.',
    preview: 'https://www.google.com/s2/favicons?domain=docs.google.com&sz=128',
  },
  {
    title: 'KIT OBD-II Dataset',
    emoji: '📊',
    href: 'https://radar.kit.edu/radar/en/dataset/bCtGxdTklQlfQcAq',
    description:
      'View the dataset source used for telemetry analysis, including metadata and access information.',
    preview: 'https://www.google.com/s2/favicons?domain=radar.kit.edu&sz=128',
  },
]

const tabs = [
  'Overview',
  'Links',
  'Updates',
  'Technical Scope',
]

const updateBullets = [
  'Built an AI-assisted eco-driving coach using OBD-II vehicle telemetry.',
  'Used IBM Granite to turn structured analytical outputs into practical coaching advice.',
  'Focused must-have scope on fuel-use estimation, inefficient pattern detection, and Granite-generated tips.',
  'Included dashboard visualisation and trip-by-trip feedback in the main user experience.',
  'Used the KIT Automotive OBD-II dataset as the primary telemetry source.',
]

const techStack = [
  'Python',
  'Pandas / NumPy',
  'Streamlit platform',
  'IBM Granite (Model: granite-4-h-small)',
  'OBD-II telemetry analytics',
]

function App() {
  const [activeTab, setActiveTab] = useState('Overview')

  const videoUrl = 'https://youtu.be/MmwQQIj04dY'
  const embeddedVideo = useMemo(() => {
    if (!videoUrl) return ''
    if (videoUrl.includes('youtube.com/watch?v=')) {
      const videoId = new URL(videoUrl).searchParams.get('v')
      return videoId ? `https://www.youtube.com/embed/${videoId}` : videoUrl
    }
    if (videoUrl.includes('youtu.be/')) {
      const videoId = videoUrl.split('youtu.be/')[1]
      return videoId ? `https://www.youtube.com/embed/${videoId}` : videoUrl
    }
    return videoUrl
  }, [videoUrl])

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">IBM Final Year Project</p>
          <h1>EcoGranite • Fuel Efficiency Coach</h1>
          <p className="hero-text">
            An end-to-end eco-driving analysis system that turns raw OBD-II vehicle
            telemetry into interpretable metrics, detects inefficient driving
            behaviours, estimates fuel usage, and generates personalised coaching
            with IBM Granite.
          </p>


          <div className="hero-buttons">
  <a
    className="primary-btn"
    href="https://ecogranite.streamlit.app"
    target="_blank"
    rel="noreferrer"
  >
    Open Live Platform
  </a>

  <a
    className="primary-btn"
    href="https://github.com/elasrines/EcoGranite-FuelEfficiencyCoach/tree/main"
    target="_blank"
    rel="noreferrer"
  >
    View GitHub Repo
  </a>
</div>

          <div className="badges">
            <span>OBD-II Analytics</span>
            <span>IBM Granite</span>
            <span>AI Coaching</span>
            <span>Interactive Dashboard</span>
          </div>
        </div>

      </header>


      <nav className="tabs" aria-label="Project sections">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={tab === activeTab ? 'tab active' : 'tab'}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>
      
      <main className="content">
        {activeTab === 'Overview' && (
  <>
  <section className="grid one">
      <article className="card">

        <div className="video-wrap">
          <iframe
            src={embeddedVideo}
            title="EcoGranite presentation video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </article>
    </section>
    <section className="grid two">
      <article className="card">
        <h2>Project Summary</h2>
        <p>
          EcoGranite is a decision-support and coaching platform for
          eco-driving analysis. It transforms raw OBD-II telemetry into
          interpretable behavioural metrics, computes an overall eco score,
          and produces practical, human-readable advice for drivers.
        </p>

        <h3>Core Objectives</h3>
        <ul>
          <li>Transform raw OBD-II telemetry into interpretable driving insights.</li>
          <li>Detect infficient patterns affecting fuel efficiency.</li>
          <li>Visualise eco score, fuel usage, and driving behaviour.</li>
          <li>Generate personalised fuel-saving recommendations using IBM Granite.</li>
        </ul>
      </article>

      <article className="card highlight">
        <h2>Why this project matters</h2>
        <p>
          Modern vehicles generate large quantities of telemetry, but most
          drivers cannot easily translate raw values into concrete fuel-saving
          actions. EcoGranite bridges that gap with analytics, interpretability,
          and AI-generated coaching.
        </p>

        <section className="grid two" style={{ marginTop: '18px' }}>
          <article className="hero-stat">
            <strong>Input</strong>
            <p>
              RPM, speed, MAF, fuel consumption, airflow, throttle position..
            </p>
          </article>

          <article className="hero-stat">
            <strong>Output</strong>
            <p>
              Eco score, detected inefficient behaviours, visual analytics
              & personalised AI eco-driving coaching.
            </p>
          </article>
        </section>
      </article>
    </section>

    <details className="definitions">
      <summary>Definitions</summary>

      <section className="metrics">
        <article className="metric-card">
          <h3>Telemetry</h3>
          <p>Processes real vehicle sensor signals from OBD-II trip data.</p>
        </article>

        <article className="metric-card">
          <h3>Behaviour Detection</h3>
          <p>
            Flags patterns like idling, high RPM at low speed, and aggressive
            acceleration.
          </p>
        </article>

        <article className="metric-card">
          <h3>Granite AI</h3>
          <p>
            Turns numerical metrics into clear and actionable eco-driving coaching.
          </p>
        </article>

        <article className="metric-card">
          <h3>Dashboard</h3>
          <p>
            Presents trip analysis, scoring, charts, and recommendations in one
            place.
          </p>
        </article>
      </section>
    </details>
  </>
)}



       

        {activeTab === 'Links' && (
          <section className="grid two">
            {links.map((link) => (
              <article className="card link-card" key={link.title}>
                <div className="link-top">
                  <img src={link.preview} alt="" />
                  <div>
                    <h3>{link.emoji} {link.title}</h3>
                    <p>{link.description}</p>
                  </div>
                </div>
                <a className="primary-btn" href={link.href} target="_blank" rel="noreferrer">
                  Open Link
                </a>
              </article>
            ))}
          </section>
        )}

        {activeTab === 'Updates' && (
          <section className="grid two">
            <article className="card">
              <h2>Project Progress Summary</h2>
              <ul>
                {updateBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                className="primary-btn"
                href="https://docs.google.com/document/d/1i2nGMdczQketJoSdZ07nO4apT52TPrFoXufwxPKZxLE/edit?tab=t.0#heading=h.xc9r866pz6tt"
                target="_blank"
                rel="noreferrer"
              >
                Open Full Updates Document
              </a>
            </article>

            <article className="card">
              <h2>Nice extras to add later</h2>
              <ul>
                <li>A final report or PDF link.</li>
                <li>Screenshots of the dashboard and charts.</li>
                <li>A small architecture diagram.</li>
                <li>A short timeline of milestones and deliverables.</li>
              </ul>
            </article>
          </section>
        )}

        {activeTab === 'Technical Scope' && (
          <section className="grid two">
            <article className="card">
              <h2>Pipeline</h2>
              <ol>
                <li>Load CSV trips.</li>
                <li>Clean and engineer features.</li>
                <li>Detect inefficient behaviours.</li>
                <li>Compute eco score.</li>
                <li>Present results in the dashboard.</li>
                <li>Generate IBM Granite coaching.</li>
              </ol>
            </article>

            <article className="card">
              <h2>Technologies</h2>
              <div className="badges tech">
                {techStack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <h3>Dataset</h3>
              <p>
                The project uses the KIT Automotive OBD-II Dataset containing
                telemetry such as engine RPM, MAF, throttle position, intake air
                temperature, coolant temperature, and vehicle speed.
              </p>
              <a
                className="primary-btn"
                href="https://radar.kit.edu/radar/en/dataset/bCtGxdTklQlfQcAq"
                target="_blank"
                rel="noreferrer"
              >
                Open KIT Dataset
              </a>
            </article>
          </section>
        )}
      </main>


      <footer className="footer">
        <p>Portfolio page for the EcoGranite IBM final year project.</p>
      </footer>
    </div>
  )
}

export default App

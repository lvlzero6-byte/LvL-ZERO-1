import "./App.css; "

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>ZEYNIN<span>.AI</span></h2>

        <button className="new-project">+ New Project</button>

        <div className="menu">
          <p>WORKSPACE</p>
          <div className="active">⌘ Editor</div>
          <div>◈ Projects</div>
          <div>▣ Files</div>
          <div>⚙ Settings</div>
        </div>

        <div className="profile">
          <div className="avatar">Z</div>
          <div>
            <b>LVL ZERO</b>
            <small>Free Plan</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header>
          <span>Workspace / Editor</span>
          <button>Publish ↗</button>
        </header>

        <section className="welcome">
          <h1>Build something <span>amazing.</span></h1>
          <p>Your AI-powered coding workspace.</p>
        </section>

        <section className="editor">
          <div className="editor-top">
            <span>● index.html</span>
            <span>HTML · CSS · JS</span>
          </div>

          <div className="editor-content">
            <div>01 &nbsp; &lt;!DOCTYPE html&gt;</div>
            <div>02 &nbsp; &lt;html lang="en"&gt;</div>
            <div>03 &nbsp; &nbsp;&lt;head&gt;</div>
            <div>04 &nbsp; &nbsp;&nbsp;&lt;title&gt;My Website&lt;/title&gt;</div>
            <div>05 &nbsp; &nbsp;&lt;/head&gt;</div>
            <div>06 &nbsp; &nbsp;&lt;body&gt;</div>
            <div>07 &nbsp; &nbsp;&nbsp;&lt;h1&gt;Hello World!&lt;/h1&gt;</div>
            <div>08 &nbsp; &nbsp;&lt;/body&gt;</div>
            <div>09 &nbsp; &lt;/html&gt;</div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

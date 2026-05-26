import { useState } from "react"

function GradSkillsLMS() {
  const [activePage, setActivePage] = useState("overview")

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#050816",
        color: "white",
        fontFamily: "Arial"
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: "250px",
          background: "#0b1020",
          padding: "20px",
          borderRight: "1px solid #1f2937"
        }}
      >
        <h2 style={{ color: "#8b5cf6", marginBottom: "30px" }}>
          GradSkills
        </h2>

        <SidebarButton
          title="Overview"
          active={activePage === "overview"}
          onClick={() => setActivePage("overview")}
        />

        <SidebarButton
          title="Courses"
          active={activePage === "courses"}
          onClick={() => setActivePage("courses")}
        />

        <SidebarButton
          title="Assignments"
          active={activePage === "assignments"}
          onClick={() => setActivePage("assignments")}
        />

        <SidebarButton
          title="AI Assistant"
          active={activePage === "ai"}
          onClick={() => setActivePage("ai")}
        />

        <SidebarButton
          title="Certificates"
          active={activePage === "certificates"}
          onClick={() => setActivePage("certificates")}
        />
      </div>

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, padding: "40px" }}>

        {activePage === "overview" && (
          <div>
            <h1>Dashboard Overview</h1>

            <div
              style={{
                display: "flex",
                gap: "20px",
                marginTop: "30px"
              }}
            >
              <Card title="Courses" value="12" />
              <Card title="Assignments" value="5" />
              <Card title="Certificates" value="3" />
            </div>
          </div>
        )}

        {activePage === "courses" && (
          <div>
            <h1>My Courses</h1>

            <div
              style={{
                display: "flex",
                gap: "20px",
                marginTop: "30px"
              }}
            >
              <CourseCard
                title="React Mastery"
                progress="72%"
              />

              <CourseCard
                title="Machine Learning"
                progress="45%"
              />
            </div>
          </div>
        )}

        {activePage === "assignments" && (
          <div>
            <h1>Assignments</h1>

            <div
              style={{
                background: "#111827",
                padding: "20px",
                borderRadius: "15px",
                marginTop: "20px"
              }}
            >
              <h3>React Project Submission</h3>
              <p>Due Date: 28 May 2026</p>
            </div>
          </div>
        )}

        {activePage === "ai" && (
          <div>
            <h1>AI Assistant</h1>

            <input
              type="text"
              placeholder="Ask AI anything..."
              style={{
                width: "400px",
                padding: "12px",
                borderRadius: "10px",
                border: "none",
                marginTop: "20px"
              }}
            />
          </div>
        )}

        {activePage === "certificates" && (
          <div>
            <h1>Certificates</h1>

            <div
              style={{
                display: "flex",
                gap: "20px",
                marginTop: "20px"
              }}
            >
              <CertificateCard title="React Certificate" />
              <CertificateCard title="AI Fundamentals" />
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

function SidebarButton({ title, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        borderRadius: "12px",
        border: active ? "2px solid #8b5cf6" : "1px solid #374151",
        background: active ? "#8b5cf6" : "#111827",
        color: "white",
        cursor: "pointer",
        fontSize: "16px"
      }}
    >
      {title}
    </button>
  )
}

function Card({ title, value }) {
  return (
    <div
      style={{
        width: "220px",
        background: "#111827",
        padding: "25px",
        borderRadius: "20px"
      }}
    >
      <h3>{title}</h3>
      <h1 style={{ color: "#8b5cf6" }}>{value}</h1>
    </div>
  )
}

function CourseCard({ title, progress }) {
  return (
    <div
      style={{
        width: "280px",
        background: "#111827",
        padding: "20px",
        borderRadius: "20px"
      }}
    >
      <h3>{title}</h3>

      <div
        style={{
          width: "100%",
          height: "10px",
          background: "#1f2937",
          borderRadius: "10px",
          marginTop: "20px"
        }}
      >
        <div
          style={{
            width: progress,
            height: "100%",
            background: "#8b5cf6",
            borderRadius: "10px"
          }}
        ></div>
      </div>

      <p style={{ marginTop: "10px" }}>
        Progress: {progress}
      </p>
    </div>
  )
}

function CertificateCard({ title }) {
  return (
    <div
      style={{
        width: "250px",
        background: "#111827",
        padding: "20px",
        borderRadius: "20px"
      }}
    >
      <h3>{title}</h3>

      <button
        style={{
          marginTop: "20px",
          padding: "10px 16px",
          background: "#8b5cf6",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer"
        }}
      >
        Download
      </button>
    </div>
  )
}

export default GradSkillsLMS
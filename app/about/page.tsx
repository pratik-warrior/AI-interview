export default function About() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      padding: '2rem',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
        About AI Interview
      </h1>
      <p style={{ fontSize: '1.125rem', lineHeight: '1.75', marginBottom: '1rem', color: '#333' }}>
        AI Interview is an innovative platform designed to help students and job seekers 
        practice their interview skills using cutting-edge artificial intelligence technology.
      </p>
      <p style={{ fontSize: '1.125rem', lineHeight: '1.75', marginBottom: '1rem', color: '#333' }}>
        Our AI interviewer provides realistic interview scenarios, personalized feedback, 
        and actionable insights to help you improve your performance and land your dream job.
      </p>
      <div style={{ marginTop: '2rem' }}>
        <a href="/" style={{ 
          color: '#0070f3', 
          fontSize: '1rem',
          textDecoration: 'underline'
        }}>
          ← Back to Home
        </a>
      </div>
    </main>
  )
}

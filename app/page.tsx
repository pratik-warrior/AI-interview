export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
        AI Interview Platform
      </h1>
      <p style={{ fontSize: '1.25rem', color: '#666', maxWidth: '600px' }}>
        Practice and improve your interview skills with our AI-powered interviewer. 
        Get real-time feedback and personalized coaching to ace your next interview.
      </p>
      <div style={{ marginTop: '2rem' }}>
        <button style={{
          padding: '1rem 2rem',
          fontSize: '1rem',
          backgroundColor: '#0070f3',
          color: 'white',
          border: 'none',
          borderRadius: '0.5rem',
          cursor: 'pointer',
          fontWeight: '600'
        }}>
          Start Practice Interview
        </button>
      </div>
    </main>
  )
}

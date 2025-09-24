 export default function Home() {
  return (
    <main style={{ 
      fontFamily: "Arial, sans-serif", 
      padding: "40px", 
      textAlign: "center" 
    }}>
      <h1>Welcome to My Next.js Project</h1>
      <p>This is a simple homepage created with Next.js 15.</p>
      <button style={{ 
        marginTop: "20px", 
        padding: "10px 20px", 
        background: "blue", 
        color: "white", 
        border: "none", 
        borderRadius: "6px", 
        cursor: "pointer" 
      }}>
        Click Me
      </button>
    </main>
  );
}

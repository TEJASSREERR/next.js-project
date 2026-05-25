import GoogleSignInButton from "@/components/GoogleSignInButton";

export default function SignInPage() {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        padding: "40px",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
        minWidth: "320px",
      }}
    >
      <h1 style={{ marginBottom: "8px", color: "#333" }}>Project-next.js</h1>
      <p style={{ marginBottom: "24px", color: "#666" }}>
        Sign in to access your dashboard
      </p>
      <GoogleSignInButton />
    </div>
  );
}
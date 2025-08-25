function LoginPage() {
  return (
    <div style={{ maxWidth: "300px", margin: "50px auto", textAlign: "center" }}>
      <h2>Login</h2>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Email"
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="password"
          placeholder="Password"
          style={{ width: "100%", padding: "8px" }}
        />
      </div>
      <button style={{ width: "100%", padding: "8px" }}>Login</button>
    </div>
  );
}

export default LoginPage;

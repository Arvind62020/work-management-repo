import AuthCard from "./AuthCard";

function AuthScreen({ users }) {
  return (
    <main className="auth-layout">
      <header>
        <h1>Task Management (Redux only)</h1>
        <p>
          Default Admin: <code>admin@local.test</code> / <code>admin123</code>
        </p>
      </header>
      <section className="auth-grid">
        <AuthCard role="admin" users={users} />
        <AuthCard role="user" users={users} />
      </section>
    </main>
  );
}

export default AuthScreen;

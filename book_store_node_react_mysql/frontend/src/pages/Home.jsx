import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="card">
      <h2>📚 Online Book Store</h2>
      <button onClick={() => nav("/register")}>Register</button>
      <button onClick={() => nav("/login")}>Login</button>
    </div>
  );
}
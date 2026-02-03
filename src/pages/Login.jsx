const Login = () => {
  return (
    <div className="container mt-5 text-center">
      <h1>🔐 Login</h1>

      <form className="mt-4">
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Contraseña"
        />

        <button className="btn btn-dark">
          Ingresar
        </button>
      </form>
    </div>
  );
};

export default Login;

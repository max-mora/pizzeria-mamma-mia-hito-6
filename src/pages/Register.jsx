const Register = () => {
  return (
    <div className="container mt-5 text-center">
      <h1>🔒 Registro</h1>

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

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Confirmar contraseña"
        />

        <button className="btn btn-dark">
          Registrarse
        </button>
      </form>
    </div>
  );
};

export default Register;

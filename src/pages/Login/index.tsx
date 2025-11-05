import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import { useState, type FormEvent } from "react";
import { auth } from "../../services/firebaseConnection";
import { signInWithEmailAndPassword } from "firebase/auth";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (email === "" || password === "") {
      toast.warning("Preencha todos os campos!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Formato de email inválido!");
      return;
    }

    const [userPart, domainPart] = email.split("@");
    if (!userPart || !domainPart.includes(".")) {
      toast.error(
        "Email inválido. Verifique o que digitou antes e depois do @"
      );
      return;
    }

    // 🔹 Tentativa de login no Firebase
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        toast.success("Login efetuado com sucesso!");
        navigate("/admin", { replace: true });
      })
      .catch((error) => {
        console.log("Erro ao fazer login:", error.code);

        if (
          error.code === "auth/invalid-credential" ||
          error.code === "auth/wrong-password"
        ) {
          toast.error("Credenciais incorretas! Verifique email e senha.");
        }
      });
  }

  return (
    <div className="flex w-full h-screen items-center justify-center flex-col">
      <Link to="/">
        <h1 className="mt-11 text-white mb-7 font-bold text-5xl">
          Dev
          <span className="bg-gradient-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent">
            Links
          </span>
        </h1>
      </Link>

      <form
        className="w-full max-w-xl flex flex-col px-2"
        onSubmit={handleSubmit}
      >
        <Input
          placeholder="Digite seu email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          placeholder="*********"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="h-9 bg-blue-600 rounded border-0 text-lg font-medium text-white"
        >
          Acessar
        </button>
      </form>
    </div>
  );
};

export default Login;

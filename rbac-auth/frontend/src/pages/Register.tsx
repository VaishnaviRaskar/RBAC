import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../utils/auth";
import toast from "react-hot-toast";
import "../styles/Register.css";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
}

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    defaultValues: { role: "USER" }
  });
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerUser(data);
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (error: unknown) {
      const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || "Registration failed";
      toast.error(message);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Create your account</h2>
        <p className="register-subtitle">Fill in your details to get started</p>
        <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Full Name
            </label>
            <input
              {...register("name", { required: "Name is required" })}
              id="name"
              name="name"
              type="text"
              required
              className="form-input"
              placeholder="Full Name"
            />
            {errors.name && (
              <p className="form-error">{errors.name.message}</p>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address"
                }
              })}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="form-input"
              placeholder="Email address"
            />
            {errors.email && (
              <p className="form-error">{errors.email.message}</p>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters"
                }
              })}
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              className="form-input"
              placeholder="Password"
            />
            {errors.password && (
              <p className="form-error">{errors.password.message}</p>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="role" className="form-label">
              Role
            </label>
            <select
              {...register("role")}
              id="role"
              name="role"
              className="form-select"
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </div>

          <button
            type="submit"
            className="register-button"
          >
            Sign up
          </button>

          <div className="register-link">
            <Link to="/login">
              Already have an account? Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
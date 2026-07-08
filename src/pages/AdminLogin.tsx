import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { AppLogo } from "@/components/common/AppLogo";
import { GlassPanel } from "@/components/common/GlassPanel";
import { MotionPage } from "@/components/common/MotionPage";
import { InputField } from "@/components/admin/FormField";
import { loginSchema, type LoginValues } from "@/lib/validation";
import { useKudoStore } from "@/store/useKudoStore";

export default function AdminLogin() {
  const navigate = useNavigate();
  const login = useKudoStore((state) => state.login);
  const session = useKudoStore((state) => state.session);
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  if (session.isAuthenticated) {
    return <Navigate to="/admin/overview" replace />;
  }

  const onSubmit = handleSubmit((values) => {
    const ok = login(values.username, values.password);
    if (ok) {
      navigate("/admin/overview");
      return;
    }
    setMessage("Invalid credentials. Use the current admin username and password from settings.");
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05070d] px-4 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(79,124,255,0.25),transparent_20%),radial-gradient(circle_at_bottom_right,rgba(156,77,255,0.25),transparent_24%)]" />
      <MotionPage>
        <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-lg items-center justify-center">
          <GlassPanel className="w-full p-8 sm:p-10">
            <AppLogo />
            <div className="mt-8 space-y-3">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Hidden admin access</p>
              <h1 className="font-display text-4xl text-white">Protected control room</h1>
              <p className="text-sm leading-7 text-white/60">
                Admin routes are locked behind session login and form validation.
              </p>
            </div>
            <form className="mt-8 space-y-4" onSubmit={onSubmit}>
              <InputField label="Username" error={errors.username?.message} {...register("username")} />
              <InputField label="Password" error={errors.password?.message} type="password" {...register("password")} />
              {message ? <p className="text-sm text-rose-300">{message}</p> : null}
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] px-6 py-3 text-sm font-medium text-white"
              >
                <LockKeyhole className="size-4" />
                Sign in
              </button>
            </form>
          </GlassPanel>
        </div>
      </MotionPage>
    </div>
  );
}

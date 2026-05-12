"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Avatar } from "../../components/ui/Avatar";
import { SafetyCertificateOutlined, EyeOutlined, InfoCircleOutlined, ArrowRightOutlined, ArrowLeftOutlined } from "@ant-design/icons";

export default function Registration() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Registration details:", { fullName, email, password });
    router.push("/");
  };

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex items-center justify-center p-6 lg:p-12">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-xl shadow-2xl bg-surface-container-lowest">
        {/* Left Side: Branding & Info */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-secondary relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full -mr-48 -mt-48 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-container rounded-full -ml-32 -mb-32 blur-2xl"></div>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
              <img
                alt="OsteoCheck Icon"
                className="h-10 w-auto rounded-lg"
                src="https://lh3.googleusercontent.com/aida/ADBb0uhrqLK66As9oXneM_60ktDOq9THsB8z2S_2pRpXTZW1STznpvSGjBc_qZtRIqwF5QfHlKdt3yE_llWzUDkOq93A4UG7ZD9W1y4Zf92fWh69C5FevhXN-A-17jmLqRtsTwi6chRsmR_mxxkuK6hEZaAp1dnPelFURp_-hOH28TQ0ur7yL9OpADBVeP8NEzSnQjIAa1owhj3gjEnsGkb-tGwxC_T5TyYfDpN5zcnbYY2b-V914rFw3kGkwNMvqFaEMbcmMMkYrQ-WNg"
              />
              <span className="font-headline font-extrabold text-2xl tracking-tighter text-white">OsteoCheck</span>
            </div>
            <h1 className="font-headline text-4xl font-bold text-white leading-tight mb-6">
              Advanced clinical <br />analytics for <br />orthopedic care.
            </h1>
            <p className="text-primary-container text-lg opacity-90 max-w-sm">
              Access specialized diagnostic tools built for high-performance clinical teams.
            </p>
          </div>
          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/20 flex items-center justify-center">
                <SafetyCertificateOutlined className="text-white text-xl" />
              </div>
              <div>
                <p className="text-white font-semibold">HIPAA Compliant</p>
                <p className="text-primary-container text-sm">Enterprise-grade security for patient imaging.</p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="flex -space-x-3">
                <Avatar
                  className="border-2 border-secondary"
                  alt="professional doctor"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP3sMMqDMCHUX9mjQGnSiJzlaUCr8jkYRfFZqOEsdEfXvi-inXYNXdv3QepNAp77o2Ndzt-4oqIEfxQ9TcHQ7v8u0HRVe1e-m4U0jytYbwskclkLqvAPvH-o-5Z1JhKJhBHxwj0uPgBXTrX9bmU6DGgU0dqxHnNrr_fAlGwAyyasNOW9ljQrEV0WUzmagTpPbZtZNmjaVS56IxxV-HurWnxLzFYwpNqBElKbqJJdTLNeqFmAxo8pbMi1cdMVGBM9HA9dmcHSa_SRfV"
                />
                <Avatar
                  className="border-2 border-secondary"
                  alt="clinical administrator"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrSsrUxqWYz8cJZCK8zflDXOVQm5HnESEQr9wmdtelPJvdivXx1g_C-wWKeqFn_tOFxWp8VKaHoCToIKBcdtENINNv0U6fBNif-OXf1bH9YruZWz1skP211zOnmCLdVKXLgVjhPeST3U0BszcaWjTMFzVehaID12eYdthS_5pN8JarLqn9Y2zETFbX0L1r7Bv3vE8QxPpr7_8zEKAugOWaka1GieCFl8JvdRZfeTFv7mLBbUXj1OBHM9tezmofihtJ4OAxzzHZPRqN"
                />
                <Avatar
                  className="border-2 border-secondary"
                  alt="specialist doctor"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDewL75IXUQLE964-QkWEhaUtqv1qtWmR5PB0i6pgzebWfqFYaNlaZomRA2pxGvwAO7e0DTR0mlBJSj3xZGsg0tTod6LSs9AJAYrQvZglFP80of2lABWvS9kAVSKRQnMLAhmpuqFIeAXpU-ji14t2802yRyYI5NWGB9spA6np4oZe0OJq0Tz8CZbtwVEi4yvqy0fkMQL0SrjN96ZkHc_IxBEcIcgJ1AGV5avVEcqVnmqPA22YSyz_dUlC_Wf9QIPHSfA3ohFpNSbD5S"
                />
                <div className="w-10 h-10 rounded-full border-2 border-secondary bg-primary flex items-center justify-center text-xs font-bold text-white z-10 line-clamp-1 truncate">+2k</div>
              </div>
              <p className="text-primary-container text-sm mt-3">Used by 2,000+ clinical specialists worldwide.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div className="p-8 lg:p-16 flex flex-col justify-center bg-white">
          <div className="mb-10 text-center lg:text-left">
            <div className="lg:hidden flex justify-center items-center gap-2 mb-8">
              <img
                alt="OsteoCheck Icon"
                className="h-8 w-auto"
                src="https://lh3.googleusercontent.com/aida/ADBb0uhrqLK66As9oXneM_60ktDOq9THsB8z2S_2pRpXTZW1STznpvSGjBc_qZtRIqwF5QfHlKdt3yE_llWzUDkOq93A4UG7ZD9W1y4Zf92fWh69C5FevhXN-A-17jmLqRtsTwi6chRsmR_mxxkuK6hEZaAp1dnPelFURp_-hOH28TQ0ur7yL9OpADBVeP8NEzSnQjIAa1owhj3gjEnsGkb-tGwxC_T5TyYfDpN5zcnbYY2b-V914rFw3kGkwNMvqFaEMbcmMMkYrQ-WNg"
              />
              <span className="font-headline font-extrabold text-xl tracking-tighter text-secondary">OsteoCheck</span>
            </div>
            <img
              alt="OsteoCheck Clinical Logo"
              className="h-10 w-auto mb-6 hidden lg:block"
              src="https://lh3.googleusercontent.com/aida/ADBb0uiEsvO3_B7uPnsGzRfmHuEDAbex8ju3dF_Dm6rWU6j-nCEw1RtgOL_IpYaimcN8zcS7gXYDvfHbicCXoNxb0-EQ2d0nt-OtjFaRhc6z4HVDxEtRUyvRk-BuFgG0VfWX4esaYSgvKgBuRVcKtwgP84Jdq_6jIe-qxe7KPDiQPsO8fwPpCP6C2UU_EfNEZJ7U5c7ak7QcZ8k4kjUyZ2LOHcvO1dRu3iQv0SuXmvS2vjNdvfzwJqz4G4qa-paq4XfhMXTBUf_LlOfOvlQ"
            />
            <h2 className="font-headline text-3xl font-extrabold text-on-surface mb-2 tracking-tight">Create your account</h2>
            <p className="text-on-surface-variant text-base">Enter your details to start the registration process.</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <Input
              label="Full Name"
              placeholder="Dr. Julian Thorne"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

            <Input
              label="Email Address"
              placeholder="julian.thorne@osteo-clinical.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Password"
              placeholder="••••••••"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              endAdornment={
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors flex items-center justify-center p-1"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <EyeOutlined className="text-xl" />
                </button>
              }
            />

            <div className="bg-primary-container p-4 rounded-xl flex gap-4 items-start border-l-4 border-primary">
              <InfoCircleOutlined className="text-primary shrink-0 mt-0.5" />
              <p className="text-sm font-medium text-on-primary-container leading-relaxed">
                A <span className="font-bold">5 digits code</span> will be sent to your e-mail on account registering to verify your clinical credentials.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="hover:scale-[1.01] flex items-center justify-center gap-2 font-body"
              >
                Sign Up
                <ArrowRightOutlined />
              </Button>
              <Link href="/login" className="text-center text-primary font-semibold py-2 hover:text-secondary transition-colors flex items-center justify-center gap-2 text-sm group">
                <ArrowLeftOutlined className="text-base group-hover:-translate-x-1 transition-transform" />
                Back to Login
              </Link>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-outline-variant/30 text-center">
            <p className="text-xs text-outline font-medium tracking-wide">
              By registering, you agree to the{" "}
              <a className="text-primary hover:underline underline-offset-4" href="#">Terms of Service</a>{" "}
              and{" "}
              <a className="text-primary hover:underline underline-offset-4" href="#">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../../components/ui/Button";
import { UserOutlined, LockOutlined, EyeOutlined, FileTextOutlined, WarningOutlined } from "@ant-design/icons";
import osteocheckLogo from '@/public/osteocheck-short-logo.png';
import { ConfigProvider, Form, Input, notification, theme as antdTheme } from "antd";
import AdminApi from "@/services/admin";
import { useUserContext } from "@/context/UserContext";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function Login() {
  const [form] = Form.useForm<LoginFormValues>();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [api, contextHolder] = notification.useNotification();
  const { login } = useUserContext();
  const router = useRouter();

  const handleSubmit = async (values: LoginFormValues) => {
    try {
      setIsLoading(true);
      const adminLoginResponse = await AdminApi.adminLogin(values);
      api.success({
        title: 'Logado com sucesso',
        placement: 'topRight'
      })
      const { user, jwt } = adminLoginResponse.data;
      login(user, jwt);
      router.replace('/');
    } catch (err: any) {
      api.error({
        title: "Erro ao fazer login",
        description: err.response?.data?.error,
        placement: "topRight",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (localStorage.getItem('token')) {
      router.replace('/');
    }
  }, [])

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {contextHolder}
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-48 w-[32rem] h-[32rem] bg-primary opacity-5 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-[1100px] grid md:grid-cols-2 bg-white rounded-xl shadow-2xl shadow-primary/5 overflow-hidden relative z-10 border border-outline-variant">

        {/* Brand/Hero Side */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-primary-gradient text-on-primary">
          <div>
            <div className="mb-12">
              <img
                alt="OsteoCheck Clinical Logo"
                className="h-16 w-auto brightness-0 invert"
                src={osteocheckLogo.src}
              />
            </div>
            <h1 className="font-headline text-4xl font-extrabold leading-tight mb-6">
              Gerenciador OSTEOCHECK <br /> <span className="text-white/80">Gerencie o sistema e seus usuários</span>.
            </h1>
          </div>
        </div>

        {/* Login Form Side */}
        <div className="p-8 md:p-16 bg-white flex flex-col justify-center">

          {/* Mobile Logo */}
          <div className="md:hidden flex items-center gap-2 mb-10">
            <img
              alt="Icon"
              className="w-10 h-10"
              src="https://lh3.googleusercontent.com/aida/ADBb0uhrqLK66As9oXneM_60ktDOq9THsB8z2S_2pRpXTZW1STznpvSGjBc_qZtRIqwF5QfHlKdt3yE_llWzUDkOq93A4UG7ZD9W1y4Zf92fWh69C5FevhXN-A-17jmLqRtsTwi6chRsmR_mxxkuK6hEZaAp1dnPelFURp_-hOH28TQ0ur7yL9OpADBVeP8NEzSnQjIAa1owhj3gjEnsGkb-tGwxC_T5TyYfDpN5zcnbYY2b-V914rFw3kGkwNMvqFaEMbcmMMkYrQ-WNg"
            />
            <span className="font-headline font-extrabold text-2xl tracking-tight text-secondary">OsteoCheck</span>
          </div>

          <header className="mb-10">
            <h2 className="font-headline text-3xl font-bold text-secondary tracking-tight">Login</h2>
            <p className="text-on-surface-variant mt-2 text-sm">Bem-vindo de volta. Insira suas credenciais de administrador para acessar o gerenciador.</p>
          </header>

          <ConfigProvider
            theme={{
              algorithm: antdTheme.defaultAlgorithm,
              token: {
                colorPrimary: "#1d4ed8",
                colorText: "#1e293b",
                colorTextPlaceholder: "#94a3b8",
                colorBorder: "#e2e8f0",
                colorBgContainer: "#ffffff",
                fontFamily: "var(--font-inter), sans-serif",
                borderRadius: 8,
              },
              components: {
                Input: {
                  controlHeight: 48,
                  borderRadius: 10,
                  paddingInline: 14,
                },
                Form: {
                  labelColor: "#475569",
                  labelFontSize: 13,
                },
              },
            }}
          >
            <Form form={form} onFinish={handleSubmit} layout="vertical">
              {/* Email Field */}
              <Form.Item
                name="email"
                label="Email"
                rules={[{ required: true, message: 'Por favor, insira seu email.' }, { type: 'email', message: 'Email inválido.' }]}
              >
                <Input
                  prefix={<UserOutlined style={{ color: '#94a3b8' }} />}
                  type="email"
                  placeholder="seu@email.com"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[{ required: true, message: 'Por favor, insira sua senha.' }]}
              >
                <Input
                  prefix={<LockOutlined style={{ color: '#94a3b8' }} />}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  size="large"
                  suffix={
                    <button
                      className="text-slate-400 hover:text-primary flex items-center justify-center p-1 transition-colors"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <EyeOutlined />
                    </button>
                  }
                />
              </Form.Item>

              {/* Actions */}
              <div className="flex flex-col gap-4 pt-2">
                <Button loading={isLoading} type="submit" variant="primary" size="lg" className="w-full font-headline">
                  Login
                </Button>
              </div>
            </Form>
          </ConfigProvider>

          <footer className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-on-surface-variant uppercase tracking-widest font-bold border-t border-outline-variant pt-6">
            <span>© 2024 OsteoCheck Clinical</span>
            <div className="flex gap-6">
              <a className="hover:text-primary transition-colors" href="#">Support</a>
              <a className="hover:text-primary transition-colors" href="#">Privacy</a>
              <a className="hover:text-primary transition-colors" href="#">Terms</a>
            </div>
          </footer>
        </div>
      </div>

      {/* Background Support */}
      <div className="mt-8 text-on-surface-variant text-[11px] flex items-center gap-2 opacity-70 font-medium">
        <WarningOutlined className="text-sm" />
        Restricted Access. Authorized clinical personnel only. All access is logged.
      </div>
    </div>
  );
}

'use client'

import AuthLayout from "../../../components/AuthLayout";
import Link from "next/link";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Avatar } from "../../../components/ui/Avatar";
import { Badge } from "../../../components/ui/Badge";
import { RightOutlined, LockOutlined, IdcardOutlined, WarningOutlined, DeleteOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import { use } from "react";
import { notification } from "antd";
import { Professional } from "@/domains/professional.domain";
import ProfessionalApi from "@/services/professional";
import { useRouter } from "next/navigation";

interface EditProfessionalProps {
  params: Promise<{ id: string }>;
}

export default function EditProfessional({ params }: EditProfessionalProps) {
  const { id } = use(params);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [professional, setProfessional] = useState<Professional | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [api, contextHolder] = notification.useNotification();
  const router = useRouter();

  useEffect(() => {
    const loadProfessional = async () => {
      try {
        setIsLoading(true);
        const response = await ProfessionalApi.getById(Number(id));
        setProfessional(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfessional();
  }, [id]);

  const handleDeleteProfessional = async () => {
    try {
      setIsLoading(true);
      await ProfessionalApi.deleteProfessional(Number(id));
      api.success({
        title: 'Profissional excluído com sucesso',
        placement: 'topRight'
      });
      //router.replace('/');
    } catch (err: any) {
      console.log(err.response);
      api.error({
        title: "Erro ao excluir profissional",
        description: err.response?.data?.error,
        placement: "topRight",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleDeactivateToggle = async () => {
    try {
      setIsLoading(true);
      const editedProfessional = await ProfessionalApi.deactivate(Number(id));
      setProfessional(editedProfessional.data);
      api.success({
        title: 'Profissional ' + (editedProfessional.data.deactivated ? 'ativado' : 'desativado') + ' com sucesso',
        placement: 'topRight'
      })
    } catch (err: any) {
      console.log(err.response);
      api.error({
        title: "Erro ao desativar profissional",
        description: err.response?.data?.error,
        placement: "topRight",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const initials = professional?.name?.substring(0, 2) ?? "ab";
  const avatarUrl = `https://api.dicebear.com/9.x/initials/svg?seed=${initials}`;

  return (
    <>
      {contextHolder}
      <AuthLayout mainClassName="flex-1 ml-64 min-h-screen bg-slate-50 dark:bg-slate-950 relative" containerClassName="max-w-4xl mx-auto px-8 py-24">
        <div className="mb-10">
          <nav className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">
            <Link href="/" className="hover:text-blue-600 transition-colors">Profissional</Link>
            <RightOutlined className="text-[16px]" />
            <span className="text-blue-600">Editar Perfil</span>
          </nav>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">Editar Profissional</h1>
          <p className="text-slate-600 dark:text-slate-400">Atualize as credenciais e o status do profissional.</p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-32">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          /* Bento Layout */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column: Identity Card */}
            <div className="md:col-span-1 space-y-6">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <Avatar
                    size="2xl"
                    bordered
                    alt={`${professional?.name ?? "Profissional"} Profile`}
                    src={avatarUrl}
                  />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{professional?.name ?? "—"}</h2>
                <Badge variant={!professional?.deactivated ? "blue" : "red"} className="uppercase tracking-wider">
                  {!professional?.deactivated ? "Ativo" : "Desativado"}
                </Badge>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-widest uppercase block mb-4">Informações do Sistema</label>
                <div className="space-y-4">
                  <div className="flex flex-col">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-semibold">ID do Profissional</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white mt-1">{professional?.id ?? "—"}</span>
                    <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                      <LockOutlined className="text-[12px]" /> Imutável
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Última Modificação</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                      {professional?.updatedAt
                        ? new Date(professional.updatedAt).toLocaleString("pt-BR")
                        : "—"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form Fields */}
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-2">
                  <IdcardOutlined className="text-blue-600" />
                  Credenciais do Profissional
                </h3>
                <form className="space-y-8">
                  <div className="space-y-6">
                    <Input
                      label="Nome completo"
                      defaultValue={professional?.name ?? ""}
                    />
                    <Input
                      label="Endereço de e-mail"
                      type="email"
                      disabled
                      defaultValue={professional?.email ?? ""}
                    />
                  </div>

                  <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">Arquivar Profissional</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Desativa o acesso sem excluir os registros</p>
                      </div>
                      <label className="inline-flex items-center cursor-pointer">
                        <input checked={professional?.deactivated} onChange={handleDeactivateToggle} className="sr-only peer" type="checkbox" />
                        <div className="relative w-12 h-7 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-end gap-4 pt-4">
                    <Link href="/">
                      <Button variant="ghost" type="button" className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 background-light">Descartar</Button>
                    </Link>
                    <Link href="/">
                      <Button variant="primary" type="button" className="px-8 py-3 gradient-cta">Salvar</Button>
                    </Link>
                  </div>
                </form>
              </div>

              <div className="bg-red-50 dark:bg-red-950/30 p-8 rounded-2xl border border-red-100 dark:border-red-900/50">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 rounded-xl">
                    <WarningOutlined />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-red-900 dark:text-red-400 mb-1">Zona de Perigo</h3>
                    <p className="text-sm text-red-700/80 dark:text-red-400/80 mb-6">Remove permanentemente o profissional do diretório OsteoCheck. Todos os registros e permissões serão perdidos.</p>
                    <Button variant="danger" className="px-6 py-3" onClick={() => setShowDeleteModal(true)}>Excluir Profissional</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </AuthLayout>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl p-10 shadow-2xl border border-white dark:border-slate-700">
            <div className="flex items-center justify-center w-20 h-20 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-3xl mb-8 mx-auto shadow-inner">
              <DeleteOutlined className="text-[40px]" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Confirmar Exclusão</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 mx-auto font-medium">
              Tem certeza que deseja excluir{" "}
              <span className="font-bold text-slate-900 dark:text-white border-b-2 border-red-200">
                {professional?.name ?? "este profissional"}
              </span>
              ? Esta ação é imediata e não pode ser revertida.
            </p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" className="px-6 py-3 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 shadow-sm" onClick={() => setShowDeleteModal(false)}>Cancelar</Button>
              <Button onClick={handleDeleteProfessional} variant="danger" className="px-6 py-3 font-bold shadow-lg shadow-red-500/30">Excluir Permanentemente</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

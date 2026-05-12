'use client'

import { use, useEffect, useState } from "react";
import AuthLayout from "../../../components/AuthLayout";
import Link from "next/link";
import { Avatar } from "../../../components/ui/Avatar";
import { Button } from "../../../components/ui/Button";
import {
  RightOutlined,
  CalendarOutlined,
  IdcardOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  UserOutlined,
  EyeOutlined,
  DownloadOutlined,
  BulbOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import { Patient, PatientsGender } from "@/domains/patient.domain";
import { QuestionnaireResponse, ResponseStatus } from "@/domains/questionnaireResponse.domain";
import PatientApi from "@/services/patient";
import QuestionnaireAPI from "@/services/questionnaire";

interface PatientQuestionnairesProps {
  params: Promise<{ id: string }>;
}

const statusConfig: Record<ResponseStatus, { label: string; className: string }> = {
  [ResponseStatus.COMPLETED]: {
    label: "Concluído",
    className: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  [ResponseStatus.IN_PROGRESS]: {
    label: "Em andamento",
    className: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  },
  [ResponseStatus.ABANDONED]: {
    label: "Abandonado",
    className: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
  },
};

function StatusBadge({ status }: { status: ResponseStatus }) {
  const config = statusConfig[status] ?? statusConfig[ResponseStatus.ABANDONED];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${config.className}`}>
      {config.label}
    </span>
  );
}

export default function PatientQuestionnaires({ params }: PatientQuestionnairesProps) {
  const { id } = use(params);

  const [patient, setPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPatient = async () => {
      try {
        setIsLoading(true);
        const response = await PatientApi.getById(Number(id));
        setPatient(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadPatient();
  }, [id]);

  const handleDownloadPDF = async (questionnaireResponseId: number) => {
    try {
      const response = await QuestionnaireAPI.downloadPDF(questionnaireResponseId);
      console.log(response);
      const url = window.URL.createObjectURL(new Blob([response], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `relatorio-${questionnaireResponseId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error(err.response);
    }
  };

  const initials = patient?.name?.substring(0, 2).toUpperCase() ?? "??";
  const avatarUrl = `https://api.dicebear.com/9.x/initials/svg?seed=${initials}`;
  const dob = patient?.dateOfBirth
    ? new Date(patient.dateOfBirth).toLocaleDateString("pt-BR")
    : "—";
  const gender = patient?.gender === PatientsGender.Male ? "Masculino" : "Feminino";
  const responses: QuestionnaireResponse[] = patient?.questionnaireResponses ?? [];

  return (
    <AuthLayout mainClassName="ml-64 pt-28 p-12 min-h-screen" containerClassName="max-w-6xl mx-auto">
      {isLoading ? (
        <div className="flex items-center justify-center py-32">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* Page Header */}
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <nav className="flex items-center gap-2 text-[10px] text-slate-400 font-bold mb-4 tracking-widest uppercase">
                <Link href="/professional-patients" className="hover:text-blue-600 transition-colors">
                  Pacientes
                </Link>
                <RightOutlined className="text-[10px]" />
                <Link href="/professional-patients" className="hover:text-blue-600 transition-colors">
                  {patient?.name ?? "—"}
                </Link>
                <RightOutlined className="text-[10px]" />
                <span className="text-blue-600">Questionários</span>
              </nav>

              <div className="flex items-center gap-6">
                <Avatar
                  alt={`${patient?.name ?? "Paciente"} Profile Photo`}
                  className="w-24 h-24 rounded-3xl border-4 border-white shadow-sm"
                  src={avatarUrl}
                />
                <div>
                  <h1 className="text-5xl font-black text-slate-900 dark:text-white font-headline tracking-tight leading-tight">
                    {patient?.name ?? "—"}
                  </h1>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                      <CalendarOutlined className="text-sm" />
                      Data de Nascimento: {dob}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                      <IdcardOutlined className="text-sm" />
                      ID: {patient?.id ?? "—"}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                      <UserOutlined className="text-sm" />
                      {gender}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm font-mono mt-1">CPF: {patient?.cpf ?? "—"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Layout */}
          <div className="grid grid-cols-12 gap-8">
            {/* Main: Questionnaire Responses List */}
            <div className="col-span-12 lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-black font-headline text-slate-900 dark:text-white">
                  Questionários do Paciente
                  <span className="ml-3 text-base font-bold text-slate-400">({responses.length})</span>
                </h2>
                <div className="flex items-center gap-2">
                  <Button variant="icon">
                    <FilterOutlined />
                  </Button>
                  <Button variant="icon">
                    <SortAscendingOutlined />
                  </Button>
                </div>
              </div>

              {responses.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 py-20 flex flex-col items-center justify-center text-center gap-3">
                  <InboxOutlined className="text-[48px] text-slate-300 dark:text-slate-600" />
                  <p className="text-slate-400 dark:text-slate-500 font-medium text-sm">
                    Nenhum questionário registrado para este paciente.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {responses.map((qr, index) => {
                    const createdDate = qr.createdAt
                      ? new Date(qr.createdAt).toLocaleDateString("pt-BR")
                      : "—";
                    const professionalName = qr.professional?.name ?? "—";
                    const professionalInitials = professionalName.substring(0, 2).toUpperCase();
                    const professionalAvatar = `https://api.dicebear.com/9.x/initials/svg?seed=${professionalInitials}`;

                    return (
                      <div
                        key={qr.id}
                        className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between group hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 transition-all duration-300"
                      >
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-colors shrink-0">
                            <BulbOutlined className="text-[28px]" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-headline leading-tight">
                                Questionário #{index + 1}
                              </h3>
                              <StatusBadge status={qr.status} />
                            </div>
                            <div className="flex items-center gap-4 mt-1.5 flex-wrap">
                              <span className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                                <CalendarOutlined className="text-xs" />
                                {createdDate}
                              </span>
                              <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
                                <img
                                  src={professionalAvatar}
                                  alt={professionalName}
                                  className="w-5 h-5 rounded-full"
                                />
                                {professionalName}
                              </span>
                              {qr.completedAt && (
                                <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                                  <CalendarOutlined className="text-xs" />
                                  Concluído em: {new Date(qr.completedAt).toLocaleDateString("pt-BR")}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          <Button variant="icon" className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2.5">
                            <EyeOutlined />
                          </Button>
                          <Button onClick={() => handleDownloadPDF(qr.id)} variant="secondary" className="flex gap-2">
                            <DownloadOutlined className="text-lg" />
                            Download PDF
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="col-span-12 lg:col-span-4 space-y-8">
              {/* Patient Info Card */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <h3 className="text-xs font-black tracking-[0.2em] uppercase text-slate-400 dark:text-slate-500 mb-6">
                  Dados do Paciente
                </h3>
                <div className="flex items-center gap-4 mb-6">
                  <Avatar
                    size="xl"
                    bordered
                    alt={patient?.name ?? "Paciente"}
                    src={avatarUrl}
                  />
                  <div>
                    <p className="text-xl font-black font-headline text-slate-900 dark:text-white">
                      {patient?.name ?? "—"}
                    </p>
                    <p className="text-sm text-slate-500 mt-0.5">{gender}</p>
                  </div>
                </div>
                <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
                  <div className="flex flex-col">
                    <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider">CPF</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white font-mono mt-0.5">{patient?.cpf ?? "—"}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider">Data de Nascimento</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{dob}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-slate-400 uppercase font-semibold tracking-wider">ID do Sistema</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{patient?.id ?? "—"}</span>
                  </div>
                </div>
              </div>

              {/* Summary Stats Card */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <h3 className="text-xs font-black tracking-[0.2em] uppercase text-slate-400 dark:text-slate-500 mb-6">
                  Resumo
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 font-medium">Total</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{responses.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 font-medium">Concluídos</span>
                    <span className="text-sm font-bold text-emerald-600">
                      {responses.filter(r => r.status === ResponseStatus.COMPLETED).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 font-medium">Em andamento</span>
                    <span className="text-sm font-bold text-amber-600">
                      {responses.filter(r => r.status === ResponseStatus.IN_PROGRESS).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 font-medium">Abandonados</span>
                    <span className="text-sm font-bold text-slate-500">
                      {responses.filter(r => r.status === ResponseStatus.ABANDONED).length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </AuthLayout>
  );
}

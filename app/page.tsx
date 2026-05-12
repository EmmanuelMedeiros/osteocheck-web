"use client";

import { useEffect, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import Link from "next/link";
import { Table } from "../components/ui/Table";
import type { ColumnsType } from "antd/es/table";
import { Dropdown } from "antd";
import {
  MoreOutlined,
  EditOutlined,
  EyeOutlined,
  LeftOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { Professional } from "@/domains/professional.domain";
import ProfessionalApi from "@/services/professional";

interface ProfessionalRow {
  id: string;
  key: string;
  name: string;
  email: string;
  status: "Ativo(a)" | "Desativado(a)";
  avatarUrl: string;
}

function mapProfessional(p: Professional): ProfessionalRow {
  const initials = p.name.substring(0, 2);
  return {
    key: String(p.id),
    id: String(p.id),
    name: p.name,
    email: p.email,
    status: p.deletedAt ? "Desativado(a)" : "Ativo(a)",
    avatarUrl: `https://api.dicebear.com/9.x/initials/svg?seed=${initials}`,
  };
}

const columns: ColumnsType<ProfessionalRow> = [
  {
    title: <span className="text-sm font-bold text-blue-900 dark:text-blue-100 font-headline tracking-tight">Profissional</span>,
    dataIndex: 'name',
    key: 'name',
    render: (_, record) => (
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold overflow-hidden">
          {record.avatarUrl ? (
            <img src={record.avatarUrl} alt={record.name} className="w-full h-full object-cover" />
          ) : (
            record.name.charAt(0)
          )}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900 dark:text-white font-headline">{record.name}</p>
          <p className="text-xs text-slate-500">ID: {record.id}</p>
        </div>
      </div>
    ),
  },
  {
    title: <span className="text-sm font-bold text-blue-900 dark:text-blue-100 font-headline tracking-tight">Email</span>,
    dataIndex: 'email',
    key: 'email',
    render: (text) => <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">{text}</span>,
  },
  {
    title: <span className="text-sm font-bold text-blue-900 dark:text-blue-100 font-headline tracking-tight">Status</span>,
    dataIndex: 'status',
    key: 'status',
    render: (status) => (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${status === 'Ativo(a)'
        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
        }`}>
        {status}
      </span>
    ),
  },
  {
    title: <span className="text-sm font-bold text-blue-900 dark:text-blue-100 font-headline tracking-tight pb-0 pt-0 block text-right w-full">Ações</span>,
    key: 'action',
    align: 'right',
    render: (_, record) => (
      <Dropdown
        trigger={['click']}
        placement="bottomRight"
        popupRender={() => (
          <div className="w-48 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-xl glass-panel overflow-hidden z-50">
            <div className="py-2">
              <Link className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors" href={`/edit-professional/${record.id}`}>
                <EditOutlined className="text-lg" />
                Editar Perfil
              </Link>
              <Link className="flex items-center gap-3 px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors" href="/professional-patients">
                <EyeOutlined className="text-lg" />
                Ver Pacientes
              </Link>
            </div>
          </div>
        )}
      >
        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all text-slate-400 cursor-pointer">
          <MoreOutlined />
        </button>
      </Dropdown>
    ),
  },
];

export default function Home() {
  const [professionals, setProfessionals] = useState<ProfessionalRow[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadProfessionals = async () => {
    try {
      setIsLoading(true);
      const response = await ProfessionalApi.getAll();
      setProfessionals(response.data.map(mapProfessional));
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProfessionals();
  }, []);

  return (
    <AuthLayout>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold font-headline text-blue-900 dark:text-blue-100 tracking-tight mb-2">
            Profissionais
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-body">
            Administre os profissionais do sistema
          </p>
        </div>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:translate-y-[-2px]">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Contagem de profissionais do sistema</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black font-headline text-blue-600 dark:text-blue-400">{professionals.length}</span>
          </div>
        </div>
      </div>

      {/* The Archive (Professional Table) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="px-8 py-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <h3 className="font-bold text-slate-900 dark:text-white text-xl">Tabela de Profissionais</h3>
        </div>
        <div className="overflow-x-auto w-full">
          <Table columns={columns} dataSource={professionals} loading={isLoading} pagination={{
            position: ['bottomLeft'], itemRender: (_, type, originalElement) => {
              if (type === 'prev') {
                return <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-400 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"><LeftOutlined className="text-lg" /></button>;
              }
              if (type === 'next') {
                return <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-400 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"><RightOutlined className="text-lg" /></button>;
              }
              return originalElement;
            }
          }} />
        </div>
      </div>
    </AuthLayout>
  );
}

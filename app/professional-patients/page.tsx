"use client";

import { useEffect, useState } from "react";
import AuthLayout from "../../components/AuthLayout";
import { Button } from "../../components/ui/Button";
import { Avatar } from "../../components/ui/Avatar";
import Link from "next/link";
import { Table } from "../../components/ui/Table";
import type { ColumnsType } from "antd/es/table";
import { FilterOutlined, SortAscendingOutlined, ArrowRightOutlined, LeftOutlined, RightOutlined, DeleteOutlined } from "@ant-design/icons";
import { Patient, PatientsGender } from "@/domains/patient.domain";
import PatientApi from "@/services/patient";

interface PatientRow {
  key: string;
  id: string;
  initials: string;
  name: string;
  gender: string;
  cpf: string;
  dob: string;
}

function mapPatient(p: Patient): PatientRow {
  const initials = p.name.substring(0, 2).toUpperCase();
  const dob = new Date(p.dateOfBirth).toLocaleDateString("pt-BR");
  const gender = p.gender === PatientsGender.Male ? "Masculino" : "Feminino";

  return {
    key: String(p.id),
    id: String(p.id),
    initials,
    name: p.name,
    gender,
    cpf: p.cpf,
    dob,
  };
}


export default function ProfessionalPatients() {
  const [patients, setPatients] = useState<PatientRow[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [patientToDelete, setPatientToDelete] = useState<PatientRow | null>(null);

  const loadPatients = async () => {
    try {
      setIsLoading(true);
      const response = await PatientApi.getAll();
      setPatients(response.data.map(mapPatient));
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await PatientApi.deleteById(Number(id));
      setPatients(patients.filter((patient) => patient.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const columns: ColumnsType<PatientRow> = [
    {
      title: <span className="text-slate-400 uppercase text-[11px] font-bold tracking-widest">Nome</span>,
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs">
            {record.initials}
          </div>
          <span className="font-semibold text-slate-900">{record.name}</span>
        </div>
      ),
    },
    {
      title: <span className="text-slate-400 uppercase text-[11px] font-bold tracking-widest">Gênero</span>,
      dataIndex: 'gender',
      key: 'gender',
      render: (text) => <span className="text-slate-600">{text}</span>,
    },
    {
      title: <span className="text-slate-400 uppercase text-[11px] font-bold tracking-widest">CPF</span>,
      dataIndex: 'cpf',
      key: 'cpf',
      render: (text) => <span className="font-mono text-sm text-slate-600">{text}</span>,
    },
    {
      title: <span className="text-slate-400 uppercase text-[11px] font-bold tracking-widest">Data de Nascimento</span>,
      dataIndex: 'dob',
      key: 'dob',
      render: (text) => <span className="text-slate-600">{text}</span>,
    },
    {
      title: <span className="text-slate-400 uppercase text-[11px] font-bold tracking-widest block text-right w-full pt-1 pb-1">Ação</span>,
      key: 'action',
      align: 'right',
      render: (_, record) => (
        <div className="flex items-center gap-2">
          <Link href={`/patient-questionnaires/${record.id}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 text-slate-700 font-bold text-[11px] uppercase tracking-wider hover:bg-blue-600 hover:text-white transition-all">
            Questionários
            <ArrowRightOutlined className="text-[16px]" />
          </Link>
          <Button
            variant="icon"
            className="hover:text-red-600 hover:bg-red-50"
            onClick={() => setPatientToDelete(record)}
            title="Excluir"
          >
            <DeleteOutlined className="text-[16px]" />
          </Button>
        </div>
      ),
    },
  ];


  return (
    <>
      <AuthLayout
        mainClassName="ml-64 flex-1 flex flex-col min-h-screen bg-surface"
        containerClassName="flex-1 flex flex-col w-full mx-auto"
      >
        <div className="p-12 mt-16 max-w-7xl mx-auto w-full flex-1 flex flex-col">

          <div className="grid grid-cols-12 gap-6 mb-12">
            <div className="col-span-12 md:col-span-8 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <h3 className="text-slate-500 text-sm font-medium mb-1">Total de Pacientes</h3>
                <p className="text-5xl font-black text-blue-600 font-headline tracking-tighter">{patients.length}</p>
              </div>
              <div className="flex -space-x-3">
                <Avatar
                  size="lg"
                  bordered
                  alt="Avatar portrait of a patient"
                />
                <Avatar
                  size="lg"
                  bordered
                  alt="Avatar portrait of a patient"
                />
                <Avatar
                  size="lg"
                  bordered
                  alt="Avatar portrait of a patient"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <div className="px-8 py-6 flex justify-between items-center border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-900 text-xl">Pacientes do Sistema</h3>
              <div className="flex gap-2">
                <Button variant="icon" className="hover:text-blue-600 hover:bg-blue-50">
                  <FilterOutlined />
                </Button>
                <Button variant="icon" className="hover:text-blue-600 hover:bg-blue-50">
                  <SortAscendingOutlined />
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto w-full">
              <Table columns={columns} dataSource={patients} loading={isLoading} pagination={{
                placement: ['bottomStart'], itemRender: (_, type, originalElement) => {
                  if (type === 'prev') {
                    return <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 transition-colors text-slate-400 border border-slate-200"><LeftOutlined style={{ color: '#475569' }} className="text-lg" /></button>;
                  }
                  if (type === 'next') {
                    return <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-50 transition-colors text-slate-400 border border-slate-200"><RightOutlined style={{ color: '#475569' }} className="text-lg" /></button>;
                  }
                  return originalElement;
                }
              }} />
            </div>
          </div>

        </div>
        <footer className="mt-auto px-12 py-8 text-[11px] text-slate-400 font-medium uppercase tracking-widest flex justify-between">
          <span>© 2024 OsteoCheck Clinical. Confidential Environment.</span>
          <div className="flex gap-6">
            <a className="hover:text-blue-600 transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-blue-600 transition-colors" href="#">Terms of Access</a>
            <a className="hover:text-blue-600 transition-colors" href="#">Security Protocols</a>
          </div>
        </footer>
      </AuthLayout>

      {/* Overlay for Modal */}
      {patientToDelete && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          {/* Modal Component */}
          <div className="glass-modal w-full max-w-md rounded-2xl p-10 shadow-2xl border border-white dark:border-slate-700 bg-white">
            <div className="flex items-center justify-center w-20 h-20 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-3xl mb-8 mx-auto shadow-inner">
              <DeleteOutlined className="text-[40px]" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-black mb-2 text-center">Confirmar Exclusão</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 mx-auto font-medium text-center">Tem certeza que deseja excluir <span className="font-bold text-slate-900 dark:text-red-400 border-b-2 border-red-200">{patientToDelete.name}</span>? Esta ação é imediata e não pode ser revertida.</p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" className="px-6 py-3 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 shadow-sm" onClick={() => setPatientToDelete(null)}>Cancelar</Button>
              <Button variant="danger" className="px-6 py-3 font-bold shadow-lg shadow-red-500/30" onClick={() => {
                handleDelete(patientToDelete.id);
                setPatientToDelete(null);
              }}>Excluir Permanentemente</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

import AuthLayout from "../../components/AuthLayout";
import Link from "next/link";
import { Button } from "../../components/ui/Button";
import { Avatar } from "../../components/ui/Avatar";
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
} from "@ant-design/icons";

export default function PatientQuestionnaires() {
  return (
    <AuthLayout mainClassName="ml-64 pt-28 p-12 min-h-screen" containerClassName="max-w-6xl mx-auto">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 text-[10px] text-slate-400 font-bold mb-4 tracking-widest uppercase">
            <Link href="/professional-patients" className="hover:text-blue-600 transition-colors">Patients</Link>
            <RightOutlined className="text-[10px]" />
            <Link href="/professional-patients" className="hover:text-blue-600 transition-colors">John Doe</Link>
            <RightOutlined className="text-[10px]" />
            <span className="text-blue-600">Questionnaires</span>
          </nav>

          <div className="flex items-center gap-6">
            <Avatar
              alt="Patient Profile Photo"
              className="w-24 h-24 rounded-3xl border-4 border-white shadow-sm"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsphDmeyLUK7brWDEWqkPpbbC8SLlE4mQtfhPqEBQVNoBb8-6aCT8PHmKV2oe4W7Ln-UMssvYYzR5WyYS2Jn7KuaRcK7_yQXkXbAgZvubyffWLHfnXosSPlPsDvUAdHnng7h4HQsIprx6FyVMCPJCl3XrIXptgoisCASpawJEv9LZt-4hcwEMpxWGUU_AVIFDdA7nByRxeuqy8C1jB1JToqUGuVSNq3xLHVcMC43njvI_3DUZIE2n-wsnm-0SBcnmFweSuEy_CFvvM"
            />
            <div>
              <h1 className="text-5xl font-black text-slate-900 dark:text-white font-headline tracking-tight leading-tight">John Doe</h1>
              <div className="flex items-center gap-4 mt-2">
                <span className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                  <CalendarOutlined className="text-sm" />
                  Data de Nascimento: 12/07/1984
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                  <IdcardOutlined className="text-sm" />
                  ID: 124
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Layout for Content */}
      <div className="grid grid-cols-12 gap-8">
        {/* Main Archive List (Col 8) */}
        <div className="col-span-12 lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-black font-headline text-slate-900 dark:text-white">Patient Questionnaires</h2>
            <div className="flex items-center gap-2">
              <Button variant="icon">
                <FilterOutlined />
              </Button>
              <Button variant="icon">
                <SortAscendingOutlined />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between group hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 transition-all duration-300">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <BulbOutlined className="text-[28px]" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-headline leading-tight">Questionário 1</h3>
                  <div className="flex items-center gap-4 mt-1.5">
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                      <CalendarOutlined className="text-xs" />
                      10/05/2026
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                      <UserOutlined className="text-xs" />
                      Dr. Sarah Connor
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="icon" className="text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 p-2.5">
                  <EyeOutlined />
                </Button>
                <Button variant="secondary" className="flex gap-2">
                  <DownloadOutlined className="text-lg" />
                  Download PDF
                </Button>
              </div>
            </div>

            {/* Questionnaire Item 2 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between group hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 transition-all duration-300">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <BulbOutlined className="text-[28px]" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-headline leading-tight">Questionário 2</h3>
                  <div className="flex items-center gap-4 mt-1.5">
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                      <CalendarOutlined className="text-xs" />
                      22/04/2026
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                      <UserOutlined className="text-xs" />
                      Dr. Sarah Connor
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="secondary" className="flex gap-2">
                  <DownloadOutlined className="text-lg" />
                  Download PDF
                </Button>
              </div>
            </div>

            {/* Questionnaire Item 3 */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between group hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 transition-all duration-300">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <BulbOutlined className="text-[28px]" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-headline leading-tight">Questionário 3</h3>
                  <div className="flex items-center gap-4 mt-1.5">
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                      <CalendarOutlined className="text-xs" />
                      15/03/2026
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                      <UserOutlined className="text-xs" />
                      Dr. Sarah Connor
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="secondary" className="flex gap-2">
                  <DownloadOutlined className="text-lg" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Contextual Data (Col 4) */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Assigned Professional Card */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xs font-black tracking-[0.2em] uppercase text-slate-400 dark:text-slate-500 mb-6">Profissional Responsável</h3>
            <div className="flex items-center gap-4 mb-8">
              <Avatar
                size="xl"
                bordered
                alt="Profissional A"
                src="https://api.dicebear.com/9.x/initials/svg?seed=Beatrice"
              />
              <div>
                <p className="text-xl font-black font-headline text-slate-900 dark:text-white">Profissional A</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}

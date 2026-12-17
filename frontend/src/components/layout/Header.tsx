import { ArrowRight, HeartHandshake, ShieldCheck } from "lucide-react";

interface HeaderProps {
  currentStep: 1 | 2 | 3;
}

const steps = [
  { number: 1, label: "เลือกแผนประกัน" },
  { number: 2, label: "ข้อมูลผู้เอาประกัน" },
  { number: 3, label: "ชำระเงิน" },
];

export default function Header({ currentStep }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
            <ShieldCheck size={23} />
          </span>

          <span>
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              ANC <span className="text-brand-600">INSURANCE</span>
            </span>

            <span className="block text-[10px] font-medium tracking-[0.18em] text-slate-400">
              INSURANCE MARKETPLACE
            </span>
          </span>
        </a>

        {/* Progress Steps */}
        <div className="hidden items-center gap-2 text-sm sm:flex">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center gap-2">
              <span
                className={
                  currentStep === step.number
                    ? "font-bold text-brand-600"
                    : currentStep > step.number
                      ? "font-medium text-green-600"
                      : "font-medium text-slate-400"
                }
              >
                {String(step.number).padStart(2, "0")} {step.label}
              </span>

              {index < steps.length - 1 && (
                <ArrowRight size={14} className="text-slate-300" />
              )}
            </div>
          ))}
        </div>

        {/* Tagline */}
        <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
          <HeartHandshake size={15} className="text-brand-600" />
          ประกันที่ใช่สำหรับคุณ
        </div>
      </div>
    </header>
  );
}

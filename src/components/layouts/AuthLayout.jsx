import Brand from "../ui/Brand";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 px-4 py-8 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-220px] h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-100/70 blur-3xl"
      />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col justify-center">
        <div className="mb-5 flex justify-center">
          <Brand />
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.24)] sm:p-8">
          <div className="mb-7 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-slate-950">{title}</h1>
            {subtitle && (
              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">{subtitle}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

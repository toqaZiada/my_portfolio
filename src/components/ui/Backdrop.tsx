/** Fixed ambient background: soft aurora glows + faint grid. Purely decorative. */
export default function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-iris-500/15 blur-[120px]" />
      <div className="absolute top-[35%] -right-40 h-[420px] w-[420px] rounded-full bg-aqua-500/10 blur-[120px]" />
      <div className="absolute bottom-0 -left-40 h-[380px] w-[480px] rounded-full bg-iris-500/10 blur-[130px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-iris-400/40 to-transparent" />
    </div>
  );
}

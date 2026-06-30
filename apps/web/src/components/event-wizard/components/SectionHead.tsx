export function SectionHead({ n, title, mb = 22 }: { n: number; title: string; mb?: number }) {
  return (
    <div className="flex items-center gap-[14px]" style={{ marginBottom: mb }}>
      <div className="w-[34px] h-[34px] rounded-full border border-[#DCD6C9] flex items-center justify-center text-[14px] font-semibold text-[#8C8678] flex-[0_0_auto]">{n}</div>
      <div className="ev-serif font-semibold text-[25px]">{title}</div>
    </div>
  );
}

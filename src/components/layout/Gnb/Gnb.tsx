import { Container } from "../Container/Container";

export function Gnb() {
  return (
    <header className="h-[60px] flex items-center border-b border-slate-200 bg-white">
      <Container>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/">
          <img
            src="/logo-only.svg"
            alt="do it 로고"
            className="block md:hidden h-10"
          />
          <img
            src="/logo-full.svg"
            alt="do it 로고"
            className="hidden md:block h-10"
          />
        </a>
      </Container>
    </header>
  );
}

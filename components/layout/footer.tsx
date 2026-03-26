export function Footer() {
  return (
    <footer className="w-full flex flex-col md:flex-row justify-between items-center px-8 py-6 bg-white border-t border-slate-100 gap-4 mt-auto">
      <div className="flex items-center gap-2">
        <span className="text-gynmed-navy font-bold font-inter text-xs uppercase tracking-widest">
          Gynmed Digital Experience
        </span>
        <span className="text-slate-300">|</span>
        <p className="text-slate-400 font-inter text-xs uppercase tracking-widest">
          © {new Date().getFullYear()}. Todos os direitos reservados.
        </p>
      </div>
      <div className="flex items-center gap-6">
        <a
          href="#"
          className="text-slate-400 hover:text-gynmed-navy font-inter text-xs uppercase tracking-widest transition-all hover:underline underline-offset-4"
        >
          Privacidade
        </a>
        <a
          href="#"
          className="text-slate-400 hover:text-gynmed-navy font-inter text-xs uppercase tracking-widest transition-all hover:underline underline-offset-4"
        >
          Termos de Uso
        </a>
        <a
          href="#"
          className="text-slate-400 hover:text-gynmed-navy font-inter text-xs uppercase tracking-widest transition-all hover:underline underline-offset-4"
        >
          Suporte
        </a>
      </div>
    </footer>
  )
}

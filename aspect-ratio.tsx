import { Link } from "@tanstack/react-router";
import { fbqTrack, genEventId } from "@/lib/fbq";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40 py-12 text-sm text-muted-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="font-serif text-xl text-foreground">Cauter<span className="text-primary">Mix</span></p>
            <p className="mt-3 text-xs leading-relaxed">Fluido Reconstrutor 300 ml. Cosmético capilar profissional para uso doméstico. Produto notificado junto à ANVISA.</p>
            <p className="mt-3 text-xs leading-relaxed">Fabricado por <strong className="text-foreground">Havanna Cosméticos</strong> — produto original e autêntico.</p>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">Institucional</p>
            <ul className="space-y-2 text-xs">
              <li><Link to="/sobre" className="hover:text-foreground">Sobre a marca</Link></li>
              <li><Link to="/contato" className="hover:text-foreground">Contato e SAC</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">Políticas</p>
            <ul className="space-y-2 text-xs">
              <li><Link to="/privacidade" className="hover:text-foreground">Política de Privacidade</Link></li>
              <li><Link to="/termos" className="hover:text-foreground">Termos de Uso</Link></li>
              <li><Link to="/trocas" className="hover:text-foreground">Trocas e Devoluções</Link></li>
              <li><Link to="/entrega" className="hover:text-foreground">Política de Entrega</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 font-semibold text-foreground">Dados da empresa</p>
            <ul className="space-y-1 text-xs">
              <li>Razão Social: Cautermix LTDA.</li>
              <li>CNPJ: 17.827.853/0001-02</li>
              <li>Endereço: Belo Horizonte, MG, Brasil</li>
              <li>SAC: (11) 91132-7877</li>
              <li>WhatsApp: <a href="https://wa.me/5564994406440" target="_blank" rel="noopener noreferrer" onClick={() => fbqTrack("Contact", { method: "whatsapp" }, { eventID: genEventId() })} className="hover:text-foreground underline">+55 64 9944-0644</a></li>
              <li>Registro ANVISA: Processo nº 25351.324505/2021-41</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-xs">
          <p>© {new Date().getFullYear()} CauterMix. Todos os direitos reservados.</p>
          <p className="mt-2 text-[11px] leading-relaxed">Produto de uso cosmético. Não substitui orientação profissional. Resultados podem variar conforme tipo de fio, histórico de tratamentos químicos e frequência de uso. Imagens meramente ilustrativas.</p>
        </div>
      </div>
    </footer>
  );
}

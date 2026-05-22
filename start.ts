import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/LegalLayout";
import { fbqTrack, genEventId } from "@/lib/fbq";

const trackContact = (method: string) =>
  fbqTrack("Contact", { method }, { eventID: genEventId() });

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e SAC — CauterMix" },
      { name: "description", content: "Fale com nosso atendimento. E-mail, WhatsApp e horários." },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
  }),
  component: () => (
    <LegalLayout title="Contato e SAC">
      <p>Nosso time atende de segunda a sexta, das 9h às 18h.</p>

      <h2>Canais oficiais</h2>
      <ul>
        <li><strong>E-mail:</strong> <a href="mailto:contato@cautermix.com.br" onClick={() => trackContact("email")}>contato@cautermix.com.br</a></li>
        <li><strong>SAC:</strong> <a href="tel:+5511911327877" onClick={() => trackContact("phone")}>(11) 91132-7877</a></li>
        <li><strong>WhatsApp:</strong> <a href="https://wa.me/5564994406440" target="_blank" rel="noopener noreferrer" onClick={() => trackContact("whatsapp")}>+55 64 9944-0644</a></li>
        <li><strong>Tempo médio de resposta:</strong> até 2 dias úteis</li>
      </ul>

      <h2>Dúvidas frequentes</h2>
      <ul>
        <li>Acompanhamento de pedido — informe o nº do pedido por e-mail.</li>
        <li>Troca ou devolução — consulte a <a href="/trocas">Política de Trocas</a>.</li>
        <li>Prazos de entrega — consulte a <a href="/entrega">Política de Entrega</a>.</li>
      </ul>

      <h2>Dados da empresa</h2>
      <ul>
        <li>Razão Social: Cautermix LTDA.</li>
        <li>CNPJ: 17.827.853/0001-02</li>
        <li>Endereço: Belo Horizonte, MG, Brasil</li>
        <li>Registro ANVISA: Processo nº 25351.324505/2021-41</li>
      </ul>
    </LegalLayout>
  ),
});

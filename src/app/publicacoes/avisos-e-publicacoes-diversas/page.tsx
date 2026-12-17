import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { avisosPublicacoes } from "@/content/transparencia";
import { CabecalhoPagina } from "@/components/layout/cabecalho-pagina";
import { Revelar } from "@/components/motion/revelar";

export const metadata: Metadata = {
  title: "Avisos e Publicações Diversas",
  description: "Comunicados, registro de chapas e demais publicações oficiais do CERISO.",
};

const dataPorExtenso = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const botao = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium transition-colors duration-300";

export default function AvisosPublicacoes() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Publicações Oficiais"
        titulo={<>Avisos e publicações <em className="not-italic text-rio">diversas.</em></>}
        texto="Comunicados e demais atos oficiais do consórcio, para consulta e download."
      />
      <section className="bg-areia py-24 md:py-32">
        <div className="container-site">
          <Link href="/transparencia#publicacoes" className="mb-12 inline-flex items-center gap-2 text-sm text-cinza underline-offset-4 hover:text-tinta hover:underline">
            <ArrowLeft className="size-4" aria-hidden /> Todas as publicações oficiais
          </Link>
          {avisosPublicacoes.map(({ assunto, documentos }) => (
            <div key={assunto} className="mb-16 last:mb-0">
              <h2 className="mb-8 text-3xl font-bold tracking-tight">{assunto}</h2>
              <Revelar emCascata className="grid gap-3">
                {documentos.map((doc) => (
                  <article key={doc.arquivo} className="flex flex-col gap-8 rounded-3xl border border-linha bg-papel p-7 md:p-9 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-col gap-5 sm:flex-row">
                      <FileText className="size-7 shrink-0 text-agua" aria-hidden />
                      <div>
                        <p className="text-sm text-cinza">
                          <time dateTime={doc.data}>{dataPorExtenso(doc.data)}</time> · {doc.detalhe}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold tracking-tight">{doc.titulo}</h3>
                        <p className="mt-2 max-w-2xl text-cinza">{doc.texto}</p>
                        {doc.observacao && <p className="mt-3 max-w-2xl text-sm text-cinza">{doc.observacao}</p>}
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                      <a href={doc.arquivo} target="_blank" rel="noopener noreferrer" className={`${botao} bg-tinta text-papel hover:bg-corrente`}>
                        <ExternalLink className="size-4" aria-hidden /> Visualizar
                        <span className="sr-only">{doc.titulo} (abre em nova aba)</span>
                      </a>
                      <a href={doc.arquivo} download className={`${botao} border border-tinta/25 hover:border-tinta`}>
                        <Download className="size-4" aria-hidden /> Baixar
                        <span className="sr-only">{doc.titulo} em PDF</span>
                      </a>
                    </div>
                  </article>
                ))}
              </Revelar>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

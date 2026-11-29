/**
 * DATACON CAIXA — portal separado para o computador do caixa.
 * Mesmo Firebase, mesmo servidor, mesmas regras e as MESMAS telas do sistema principal (vindas do submódulo datacon/).
 * Só entra quem tem a permissão do caixa (caixa.ver) na empresa escolhida; contas da plataforma não usam este portal.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Wallet, BarChart3, ShieldCheck, Bell, LifeBuoy, Building2 } from 'lucide-react';
import '@app/estilo.css';
import { ProvedorSessao, useSessao } from '@app/sessao';
import { ProvedorToast, Aviso, Marca } from '@app/ui';
import Casca, { ItemMenu } from '@app/Casca';
import Entrar from '@app/paginas/Entrar';
import Codigo from '@app/paginas/Codigo';
import Ativar from '@app/paginas/Ativar';
import Empresas from '@app/paginas/Empresas';
import Seguranca from '@app/paginas/Seguranca';
import { Caixa, RelatorioCaixas } from '@app/empresa/caixa';
import { CentralNotificacoes, Suporte } from '@app/empresa/etapa8';
import { iniciarContingencia } from '@app/contingencia';

const SISTEMA = String(import.meta.env.VITE_URL_SISTEMA || '');
iniciarContingencia();
if ('serviceWorker' in navigator && import.meta.env.PROD) addEventListener('load', () => { navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL }).catch(() => null); });

function Fora({ titulo, texto }: { titulo: string; texto: string }) {
  const s = useSessao();
  return <div className="acesso"><div className="card col" style={{ maxWidth: 460 }}><Marca sub="CAIXA" /><h2>{titulo}</h2><p>{texto}</p>
    <div className="linha">{SISTEMA && <a className="btn" href={SISTEMA}>Abrir o sistema principal</a>}<button className="btn sec" onClick={() => s.sair()}>Sair</button></div></div></div>;
}

function PortalCaixa() {
  const s = useSessao(), p = s.pode;
  if (s.plat) return <Fora titulo="Portal exclusivo das lojas" texto="Contas da plataforma DATACON não operam caixa de empresas." />;
  if (!p('caixa.ver')) return <Fora titulo="Sem acesso ao caixa" texto="O seu perfil nesta empresa não usa o DATACON CAIXA. Peça a liberação ao administrador da empresa ou use o sistema principal." />;
  const itens: ItemMenu[] = [
    { para: '/app', rotulo: 'Caixa', icone: <Wallet />, grupo: 'DATACON CAIXA' },
    ...(p('caixa.relatorios') ? [{ para: '/app/relatorio', rotulo: 'Relatório de caixas', icone: <BarChart3 /> }] : []),
    { para: '/app/notificacoes', rotulo: 'Notificações', icone: <Bell />, grupo: 'Conta' },
    ...(p('suporte.ver') ? [{ para: '/app/suporte', rotulo: 'Suporte DATACON', icone: <LifeBuoy /> }] : []),
    { para: '/app/seguranca', rotulo: 'Minha conta', icone: <ShieldCheck /> },
    { para: '/empresas', rotulo: 'Trocar de empresa', icone: <Building2 /> },
  ];
  return <Casca itens={itens} sub={`CAIXA · ${s.empresa?.nome || ''}`}>
    {!navigator.onLine && <Aviso tipo="alerta">Sem internet: pagamentos só podem ser confirmados com conexão. As vendas continuam aguardando pagamento.</Aviso>}
    <Routes>
      <Route index element={<Caixa />} />
      {p('caixa.relatorios') && <Route path="relatorio" element={<RelatorioCaixas />} />}
      <Route path="notificacoes" element={<CentralNotificacoes />} />
      {p('suporte.ver') && <Route path="suporte" element={<Suporte />} />}
      <Route path="seguranca" element={<Seguranca />} />
      <Route path="*" element={<Navigate to="/app" replace />} />
    </Routes>
  </Casca>;
}

function Exige({ children, empresa }: { children: JSX.Element; empresa?: boolean }) {
  const s = useSessao();
  if (s.carregando) return <div className="acesso"><div className="card"><p className="mut">Carregando…</p></div></div>;
  if (!s.user) return <Navigate to="/entrar" replace />;
  if (s.precisaCodigo) return <Codigo sub="DATACON CAIXA" />;
  if (empresa && !s.tid && !s.plat) return <Navigate to="/empresas" replace />;
  return children;
}
function Raiz() { const s = useSessao(); if (s.carregando) return null; return <Navigate to={!s.user ? '/entrar' : s.tid || s.plat ? '/app' : '/empresas'} replace />; }

ReactDOM.createRoot(document.getElementById('raiz')!).render(
  <React.StrictMode><ProvedorToast><ProvedorSessao><BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}><Routes>
    <Route path="/" element={<Raiz />} />
    <Route path="/entrar" element={<Entrar sub="DATACON CAIXA" semCadastro />} />
    <Route path="/ativar" element={<Ativar />} />
    <Route path="/empresas" element={<Exige><Empresas /></Exige>} />
    <Route path="/plataforma/*" element={<Exige><PortalCaixa /></Exige>} />
    <Route path="/app/*" element={<Exige empresa><PortalCaixa /></Exige>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></BrowserRouter></ProvedorSessao></ProvedorToast></React.StrictMode>,
);

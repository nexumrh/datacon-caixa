# DATACON CAIXA

Portal separado do caixa, para o computador do caixa da loja: abrir e fechar o caixa, receber as vendas pelo protocolo,
sangria, suprimento, estornos, nota fiscal (NFC-e) e relatório de caixas.

- **Mesmo sistema**: usa o mesmo Firebase, o mesmo servidor, as mesmas regras de segurança e as **mesmas telas** do
  [DATACON](https://github.com/nexumrh/datacon), que entra aqui como submódulo (`datacon/`). Nada é copiado: o que
  mudar no caixa do sistema principal muda aqui também quando o submódulo for atualizado.
- **Quem entra**: quem tem a permissão do caixa na empresa (por padrão: caixa, gerente e administrador). Contas da
  plataforma não usam este portal. O caixa continua disponível também no sistema principal.
- **Sem internet**: pagamento só é confirmado com conexão; a venda continua aguardando pagamento.

## Rodar e publicar
```
git clone --recurse-submodules https://github.com/nexumrh/datacon-caixa && cd datacon-caixa
npm ci
cp .env.exemplo .env.homolog   # preencha com o mesmo firebaseConfig do sistema principal
npm run build:homolog
firebase hosting:sites:create datacon-caixa-homolog --project homolog   # uma vez
firebase deploy --project homolog --only hosting:caixa
```
No Firebase: Authentication → Configurações → Domínios autorizados → inclua `datacon-caixa-homolog.web.app`
(e o domínio de produção).

## Atualizar para a versão nova do sistema principal
```
git submodule update --remote datacon && npm run build && git commit -am "Atualiza o DATACON" && git push
```

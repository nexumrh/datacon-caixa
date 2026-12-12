# DATACON CAIXA

Frente de caixa (PDV) das lojas DATACON, em **um único arquivo** (`index.html`), para o computador do caixa.
Publicado grátis no GitHub Pages: **https://nexumrh.github.io/datacon-caixa/**

- **Mesmo sistema**: usa o mesmo Firebase (`datacon-dc547`), o mesmo servidor (Worker da Cloudflare) e as mesmas
  regras de segurança do [DATACON](https://github.com/nexumrh/datacon). Toda gravação passa pelo servidor, que confere
  permissões, preços, estoque e grava a auditoria. A página nunca define preço nem baixa estoque sozinha.
- **Quem entra**: quem tem a permissão do caixa na empresa (caixa, gerente e administrador). Contas da plataforma não.

## O que tem
| Tela | Para quê |
|---|---|
| Lançar produtos (F2) | PDV: leitor de código de barras, IMEI ou etiqueta; `3*código` para várias unidades; desconto por item e geral (R$ ou %); cliente pelo CPF com cadastro rápido e CEP automático; vendas suspensas; cupom guardado se a página fechar |
| Finalizar (F8) | Registra a venda e confirma cada pagamento (dinheiro com troco, PIX, débito, crédito parcelado, financiamento), dividido em várias formas; NFC-e automática quando a empresa tem a nota fiscal ligada; comprovante 80 mm / 58 mm / A4 |
| Receber vendas (F9) | Fila ao vivo das vendas dos vendedores aguardando pagamento; vendas com desconto aguardando autorização |
| Consulta de preço (F3) | Preço, situação e saldo por loja de qualquer item, em cartões; Enter procura em todas as lojas |

Cancelamentos de ordens (abertas ou pagas) são feitos só pelo SOLUTION: o estorno sai em dinheiro do caixa aberto da loja, sozinho (ou na próxima abertura). Ordem sem pagamento em 1 hora é cancelada automaticamente. A situação de uma ordem é consultada no chat (botão "Consultar ordem").
| Resumo do turno | Esperado por forma, recebido por forma e por hora, ticket médio, leitura X |
| Sangria e suprimento (F10) | Com contagem por cédulas e comprovante em duas vias |
| Vendas do caixa | Reimpressão do comprovante, emissão e consulta da NFC-e |
| Notas fiscais | Notas da loja por período, com busca e filtros (autorizadas, a emitir, em processamento, canceladas); emitir a NFC-e de uma venda paga; ver detalhes, chave e XML; imprimir o DANFE NFC-e com QR Code (80 mm / 58 mm); atualizar a situação na SEFAZ; cancelar dentro do prazo (quem aprova devoluções); planilha e lista impressa |
| Fechar caixa | Contagem por cédulas, conferência cega opcional, diferença justificada, relatório de fechamento |
| Relatório de caixas | Por operador, loja e período; exporta planilha (CSV) e imprime |
| Segurança | Bloqueio do caixa com senha (manual ou por inatividade), código do autenticador quando ativo |

## Permissões
Por padrão o perfil **Operador de caixa** recebe pagamentos, mas não lança vendas nem cadastra clientes (regra do
DATACON). Para o caixa lançar produtos, o administrador da empresa libera, no sistema principal
(Configurações → matriz de permissões), **Vendas: cadastrar** e, se quiser, **Clientes: cadastrar** para o perfil Operador de caixa.
Gerente e administrador já podem.

## Publicar
Cada envio para a `main` publica sozinho pelo workflow `Site (GitHub Pages)`.
Antes da 1ª vez: Settings → Pages → Source = **GitHub Actions**. Variável do repositório `SERVIDOR_URL` = endereço do
Worker do DATACON (sem ela, usa `https://datacon.nexumrh1.workers.dev`).
No Firebase: Authentication → Configurações → Domínios autorizados → `nexumrh.github.io`.

Opcional, Firebase Hosting: `firebase deploy --project homolog --only hosting:caixa`.

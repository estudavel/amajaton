# Contexto do projeto

- Marca Amajaton, fabricante de jeans feminino para o atacado.
- Etapa de revisão. A direção Etiqueta Bordada, o wordmark tipográfico e a paleta constam como proposta para aprovação em [DESIGN-DNA.md](DESIGN-DNA.md).
- A entrega inclui Home, catálogo de 12 shorts com filtros, Sobre e contato direto pelo WhatsApp provisório `+55 81 99487-7197`.
- O catálogo usa as fotos do acervo fornecido e nomes descritivos com referências provisórias. O acervo publicado no protótipo contém apenas shorts.
- A seleção permanece no navegador e gera uma mensagem com referência e nome de cada modelo. A confirmação de disponibilidade, grade e condições acontece na conversa.
- O código fica no checkout `work`. O build padrão tem rotas de navegador e o HTML autônomo usa rotas com hash e incorpora fotos e fontes.
- Skills aplicadas no projeto. Frontend Design para composição, Animate para feedback e entrada do painel, Web Design Guidelines para auditoria e Cloud Runtime e Cloud Desktop para validação e revisão privada.

## Verificações

- Build web e build HTML autônomo concluídos. O bundler emitiu avisos sobre diretivas de bibliotecas para clientes React.
- Playwright e Chromium passaram em 14 testes do site em cada modo, desenvolvimento e build de produção. A cobertura inclui seis larguras de 320 a 1440 px, histórico de filtros, seleção persistente, abertura do destino simulado do WhatsApp, navegação por teclado, foco e movimento reduzido.
- Axe executou em Home, Catálogo, Sobre e no painel de seleção em 390 e 1440 px, com zero violações nas regras verificadas.
- A validação do estúdio passou no teste pnpm, no typecheck, nos builds das fixtures e em 18 testes de navegador.
- Três execuções por rota no build local com Chromium a 390 px, cache frio, latência de 75 ms, download simulado de 3,2 Mbps e CPU a 4× de lentidão. LCP mediano de 0,92 s na Home, 1,40 s no catálogo e 1,36 s em Sobre. CLS mediano de 0 nas três rotas.
- Capturas reais foram conferidas a 1440 e 390 px. O comparativo visual, as capturas e o site interativo estão na aba privada **Amajaton | Revisão** do Chrome compartilhado e na pasta gerada `dist-portable/revisao/`.

## Limites e próxima revisão

O ambiente oferece SSH e revisão no Chrome compartilhado. O endereço HTTP externo de prévia e a pasta de anexos do chat estavam indisponíveis. A abertura de arquivo via `file://` estava bloqueada pelo Chromium do Cloud. O HTML autônomo foi verificado por HTTP local com a rede desligada depois da leitura inicial.

As medições são de laboratório. Ficaram pendentes testes em aparelhos físicos, com leitores de tela e a confirmação de recebimento pelo WhatsApp real. A publicação em produção depende de aprovação explícita.

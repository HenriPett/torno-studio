// Read-only QA for the complete published blog source. Run after npm run build.
// Usage: node scripts/test-blog-release.mjs [release-root]
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, join } from 'node:path';
import {
  assert, attr, baselinePaths, blogIndices, links, metas, origin, page,
  runChecks, schemas, schemaTypes, sitemapUrls, tags, text,
} from './test-blog-common.mjs';
import { externalCanonical } from '../src/config/blog-external-canonical.mjs';

const root = resolve(process.argv[2] ?? '.');
const dist = join(root, 'dist');
const manifest = JSON.parse(await readFile(join(root, '.astro/blog-manifest.json'), 'utf8'));
const expected = [
  ["torno-artigo-pt-20261106-sistema-multilingue", "/blog/sistema-multilingue-requisitos-aceite/", "025c0d2fa9f1f56f7f6de60e1ac9dbe5009bc33d788b708bc2db210216351002", ["torno-sistema-multilingue-percurso.svg"]],
  ["torno-artigo-pt-20261109-acoes-lote", "/blog/acoes-lote-sistema-falhas-parciais/", "f33463418171dc486e0cc02c641bfbe8ba7af49a716af34964ab01fbc59316e9", ["torno-lote-resultados.svg", "torno-lote-retomada.svg"]],
  ['torno-artigo-pt-20261014-planilhas', '/blog/quando-automatizar-processos-planilhas/', 'a84d4826d4b1d68efc03767aea2c09dd2ba8386a7b1ddaee87f235cc15974d66', []],
  ['torno-artigo-pt-20261015-criterios-aceite-mvp', '/blog/criterios-aceite-mvp/', 'bfee8c6b195d2ee2b3946327aa0e010348921bde6edc64c29169ab00e5d151e2', ['torno.svg']],
  ['torno-artigo-pt-20261015-integracao-erp-briefing', '/blog/integracao-erp-briefing-orcamento/', '133f80ab8567ba74e30f4a178000ec0414b8a2771b182e052ef85d991deaf235', ['integracao-erp-fluxo.svg', 'integracao-erp-pendencias.svg']],
  ['torno-artigo-pt-20261015-antes-de-refazer-sistema-evidencias', '/blog/antes-de-refazer-sistema-evidencias/', '3b64339e8b72d2d8b3359b3275c568e5d6924261bd09de3cec630e705a93d79d', ['evidencias-decisao.svg', 'exemplo-aprovacao.svg']],
  ['torno-artigo-pt-20261016-custo-manutencao-software-apos-lancamento', '/blog/custo-manutencao-software-apos-lancamento/', '560cb0f8a33dbba8d7db6018507c9d2c122cf420da4d82a2382d88505f3757e8', ['orcamento-apos-lancamento.svg']],
  ['torno-artigo-pt-20261016-migracao-dados-validacao', '/blog/migracao-dados-validacao-troca-sistema/', '7558a4d1482fb7dfbf8cfccc495efa997de243f8d82d8f5ac182c6489710a86d', ['migracao-validacao.svg', 'migracao-corte.svg']],
  ['torno-artigo-pt-20261019-passagem-tecnica-fornecedor', '/blog/troca-fornecedor-software-passagem-tecnica/', '26e905dd66382c942f9f7a6ac4aa7295e5e4a2a25444eff92683eebf3126ff27', ['torno-inventario-passagem.svg', 'torno-transferencia-verificacao.svg']],
  ['torno-artigo-pt-20261019-erro-intermitente-evidencias', '/blog/erro-intermitente-software-evidencias/', '8c2fd8158c8ebf143cc081e1fc1230c16c182fbf41db6aae4e2a8d256feff6a8', ['torno-ficha-erro-intermitente.svg', 'torno-fluxo-erro-intermitente.svg']],
  ['torno-artigo-pt-20261019-priorizar-mudancas-mvp', '/blog/mvp-pos-lancamento-priorizar-mudancas/', '665b96f5b6df7b8076203b693ebf5b929f06c9657a0e5ad0c8f1b7485590a8ae', ['torno-sinais-ficha-decisao.svg', 'torno-ciclo-priorizacao-mvp.svg']],
  ['torno-artigo-pt-20261020-prova-restauracao-backup', '/blog/prova-restauracao-backup-software/', '3578ab18ab6527c8d5665df7bc3bd73f60adb8f0b911bee96fd819bb6949f6b4', ['torno-prova-fluxo-restauracao.svg', 'torno-ficha-prova-restauracao.svg']],
  ['torno-artigo-pt-20261020-evento-duplicado', '/blog/integracao-evento-duplicado-regra-negocio/', '3c76f468d5d7133b8bec77e0b9503452da224f7b68adb9ca521b7435e61360e8', ['mesmo-evento-efeito.svg', 'aceite-evidencias.svg']],
  ['torno-artigo-pt-20261020-teste-carga-evidencias', '/blog/teste-carga-evidencias-liberar-sistema/', '2e3f8187960ac55bddd1fa2a918c68f2a419142c781963187d55bed8a33166d2', ['torno-carga-cenario.svg', 'torno-carga-relatorio.svg']],
  ['torno-artigo-pt-20261021-permissoes-acesso', '/blog/permissoes-acesso-software-regras-negocio/', 'c1b602c5509387bf4dd3ee76a0ec6fa476a24b337710fa3e577ba5fa97ae1711', ['matriz-permissoes.svg', 'regra-cenarios-evidencia.svg']],
  ['torno-artigo-pt-20261021-trilha-auditoria', '/blog/trilha-auditoria-sistema-requisitos-negocio/', '4c2410d08fe0b0be5f023540d35cae00b338bef54065efde7a21a4b8c2ecd359', ['ficha-evento-auditoria.svg', 'do-evento-a-evidencia.svg']],
  ['torno-artigo-pt-20261021-plano-rollback', '/blog/plano-rollback-atualizacao-sistema/', '1345bf9331cebbb888610f4ccb276ff143ac382c2d78df7e5d83ecd6e95f95c1', ['torno-rollback-gatilhos-responsaveis.svg', 'torno-rollback-limites-verificacao.svg']],
  ['torno-artigo-pt-20261022-acessibilidade-aceite', '/blog/acessibilidade-software-sob-medida-aceite/', '8fa056dff85b9f0daa48406e139e005a516dedc58f02d97757cc177e280463f4', ['torno-acessibilidade-fluxo-aceite.svg', 'torno-acessibilidade-evidencia-pendencias.svg']],
  ['torno-artigo-pt-20261022-ambiente-homologacao', '/blog/ambiente-homologacao-conferir-antes-testar-sistema/', '0f0708be733aadb46390d2a0311c33b310ce6a88569b51ac12b379cde64dc7e0', ['torno-homologacao-conexoes-ambiente.svg', 'torno-homologacao-destino-pendente.svg']],
  ['torno-artigo-pt-20261022-monitoramento-alertas', '/blog/monitoramento-software-alertas-fluxo-critico/', 'ce937c915771947017a402ec3b160244feb60ebc1fd51d66eb51d73c443558d5', ['torno-acordo-alerta-fluxo.svg', 'torno-ensaio-cadeia-alerta.svg']],
  ['torno-artigo-pt-20261023-limites-api-cota', '/blog/limites-api-integracao-cota/', '16ce502784889115fc254eae1de18b58f77947dc52e55b1b78906796b333974a', ['torno-api-cota-pendencia.svg', 'torno-api-cota-evidencia.svg']],
  ['torno-artigo-pt-20261023-importacao-planilhas-erros', '/blog/importacao-planilhas-sistema-tratar-erros/', 'c2deb1fc418d548a2b4f9c003654a86081910ac4e4a6bd222bb61f89e064b95f', ['torno-importacao-fluxo.svg', 'torno-importacao-erros.svg']],
  ['torno-artigo-pt-20261023-datas-fusos', '/blog/datas-fusos-sistema-prazos-relatorios/', 'af589e75b6907bff2685780b8fc453d5cc74b63e8716a7c9f56f1f15f7ab791e', ['torno-datas-regras.svg', 'torno-datas-aceite.svg']],
  ['torno-artigo-pt-20261026-edicao-simultanea', '/blog/edicao-simultanea-sistema-conflitos/', 'c96209b7141ce8f22ac00a98990af7545c384291f6068560d416492bb2752a01', ['torno-edicao-simultanea-fluxo.svg', 'torno-edicao-simultanea-aceite.svg']],
  ['torno-artigo-pt-20261026-exportacao-dados', '/blog/exportacao-dados-sistema-aceite/', '8ce0ca37bf6cf036c9c5cad1ece95442ce2ec329252241c3688b777feeb4e5e9', ['torno-exportacao-contrato.svg', 'torno-exportacao-aceite.svg']],
  ['torno-artigo-pt-20261026-emails-sistema', '/blog/emails-sistema-envio-entrega-falha/', '5de6946d981f0d136755d30530e2686e069867cd503070a6d15fa3e41b4205bb', ['torno-email-etapas.svg', 'torno-email-evidencias.svg']],
  ['torno-artigo-pt-20261027-anexos', '/blog/anexos-sistema-envio-consulta-arquivos/', 'eabce03e8a95fdf5075e3c46195dabcc934be9e96c497f1ce6bc5a1f877e0c10', ['torno-anexo-estados.svg', 'torno-anexo-aceite.svg']],
  ['torno-artigo-pt-20261027-fluxo-aprovacao', '/blog/fluxo-aprovacao-sistema-regras/', '0d530977411b09950c8e3cf263d4f52e683c3ae3d6b9e19be8bd4c1e4d9cdfb2', ['torno-aprovacao-estados.svg', 'torno-aprovacao-aceite.svg']],
  ['torno-artigo-pt-20261027-busca-filtros', '/blog/busca-filtros-sistema-resultados/', '6b1bc35e827131fa62b543bee0c3a3586f0d5748b77596b438fe6502039bd285', ['torno-busca-contrato.svg', 'torno-busca-aceite.svg']],
  ['torno-artigo-pt-20261028-recuperacao-senha', '/blog/recuperacao-senha-sistema-aceite/', 'bb32f48d4f0c97dc8f1f40f67531a36456af3c982d29db46cf63b21d65c79c22', ['torno-recuperacao-etapas.svg', 'torno-recuperacao-aceite.svg']],
  ['torno-artigo-pt-20261028-arquivar-excluir', '/blog/arquivar-excluir-registros-sistema/', '69b039af4c60e47c6d377f62b8a74c8b72d113a7f6b9ffe3fa212721ec3d219d', ['torno-registros-acoes.svg', 'torno-registros-aceite.svg']],
  ['torno-artigo-pt-20261028-cancelamento-solicitacao', '/blog/cancelamento-solicitacao-sistema/', '7bea1c7c30e961029874213afe6d7bdd8f9d6c371fc755191374e5a9d6a81672', ['torno-cancelamento-estados.svg', 'torno-cancelamento-aceite.svg']],
  ['torno-artigo-pt-20261029-valores-monetarios', '/blog/valores-monetarios-arredondamento-sistema/', 'af8758a4b9a209d3e6c17c3510b2695e8fccee1529c077e53dc9945e8a2334db', ['torno-monetarios-regras.svg', 'torno-monetarios-aceite.svg']],
  ['torno-artigo-pt-20261029-eventos-fora-ordem', '/blog/integracao-eventos-fora-ordem/', 'd3db36d1575aba85a547417e0880ce69e80d02f0dc87ae53d645b2ef747aac07', ['torno-eventos-ordem.svg', 'torno-eventos-aceite.svg']],
  ['torno-artigo-pt-20261029-liberacao-gradual', '/blog/liberacao-gradual-funcionalidade-piloto/', '9e19e3ba58ff1a486df37c39728212ca836d149d329be47c693cdc17e4dee71b', ['torno-piloto-escopo.svg', 'torno-piloto-decisao.svg']],
  ['torno-artigo-pt-20261030-sistema-sem-internet', '/blog/sistema-sem-internet-dados-sincronizacao/', '8bcfd94a4508c9d77058d0508d2d3638d0883a7d1cefaac30ee2ec93f0d1c84e', ['torno-offline-mapa.svg', 'torno-registro-passaporte.svg']],
  ['torno-artigo-pt-20261030-agente-erp-permissoes', '/blog/agente-ia-erp-permissoes-acoes/', '17651af05c4068de5bd19ee6a79d7f83bbc8ce70cb472b85b14577cfac3f7cfe', ['torno-agente-erp-tres-niveis.svg', 'torno-agente-erp-matriz.svg']],
  ['torno-artigo-pt-20261030-mfa-aceite', '/blog/autenticacao-dois-fatores-sistema-requisitos-aceite/', '4a9bf76b592884b84f2620a52d6cc4f38686a8ea0f6b69cc92fc806370615aeb', ['torno-mfa-duas-portas.svg', 'torno-mfa-caderno-ensaios.svg']],
  ['torno-artigo-pt-20261102-isolamento-multiempresa', '/blog/sistema-multiempresa-isolamento-dados-aceite/', '63ce1cc1a12e21ecb8557fb67b979e7c40f868e442ed66e99fa43f2018128187', ['torno-multiempresa-vitrines.svg', 'torno-multiempresa-ensaio.svg']],
  ['torno-artigo-pt-20261104-agendamento-reserva-dupla', '/blog/sistema-agendamento-reserva-dupla-aceite/', '09570877691f5d03639bb9c4332329b802de492895fd677dd152b185a0822838', ['torno-agenda-sobreposicao.svg', 'torno-agenda-duas-tentativas.svg']],
  ['torno-artigo-pt-20261104-dashboard-erp-divergencias', '/blog/dashboard-erp-numeros-divergentes-aceite/', '17af47218f9fc87946fc677504429d92b7ec51658b50bfa4b9955660d322b588', ['torno-painel-lentes.svg', 'torno-painel-relogio.svg']],
  ['torno-artigo-pt-20261104-web-push-pwa', '/blog/notificacoes-push-pwa-app-web-aceite/', 'f1655a5aa66156edef3f0a0ef9d0f772225458d649bebe3e6bf208e45c4a4752', ['torno-push-quatro-telas.svg', 'torno-push-validade.svg']],
  ['torno-artigo-pt-20261104-pagamentos-status', '/blog/integracao-pagamentos-status-pedido-aceite/', '7fec1f79d3421976cdce7eb4c769864bf43cc51c81f387ab47cba5d9d208a8cc', ['torno-pagamentos-prancheta.svg', 'torno-pagamentos-ensaio.svg']],
  ['torno-artigo-pt-20261103-whatsapp-avisos', '/blog/whatsapp-sistema-avisos-automaticos-aceite/', '8170ec26a8b6cc6d507528d7bbf6ef606b006d1c68b74eef80cc073b956a5238', ['torno-whatsapp-pedido.svg', 'torno-whatsapp-resposta.svg']],
  ['torno-artigo-pt-20261103-login-unico-sso', '/blog/login-unico-sso-sistema-interno-aceite/', '16be8a7cfdd64e473367d641914368e234d26bcf09f5b3f43a5024d28202c6f9', ['torno-sso-portas.svg', 'torno-sso-saida.svg']],
  ['torno-artigo-pt-20261103-ocr-pdf-revisao', '/blog/ocr-pdf-sistema-revisao-dados-aceite/', 'bf5007ff39b08b2b3efebd065ddd28c5259015048da2a3984ecce4cb9dac10ef', ['torno-pdf-campos.svg', 'torno-pdf-conferencia.svg']],
  ['torno-artigo-pt-20261102-assinatura-status', '/blog/assinatura-eletronica-sistema-status-documento-aceite/', 'e2a17685901aa2f20895a0f5474246bc5b5caa34985dcbc5867d251710dd791f', ['torno-documento-estados.svg', 'torno-assinatura-recibo.svg']],
  ['torno-artigo-pt-20261102-leitor-codigo-barras', '/blog/leitor-codigo-barras-sistema-requisitos-aceite/', 'a8f3632b4d36bcbbfb0cd6510de1b2a294ef41bac738b259bcb00b3975811d6f', ['torno-bancada-leitura.svg', 'torno-etiquetas-ensaio.svg']],
  ['torno-artigo-pt-20261105-substituto-aprovador', '/blog/substituto-aprovador-ausencia-sistema-aceite/', '87130fe0820c72c15715865a2ba570f2a5e8bbc3b3fe8e63cd3268c7343d7108', ['torno-ausencia-agenda.svg', 'torno-substituto-ficha.svg']],
  ['torno-artigo-pt-20261105-sessao-formulario', '/blog/sessao-expirada-formulario-dados-aceite/', 'f0f5090555b5a1de6f819b423046cecf99b7efd3e3c6e8f0ec13f43eb6e5fc52', ['torno-sessao-formulario.svg', 'torno-sessao-ensaios.svg']],
  ['torno-artigo-pt-20261105-campos-condicionais', '/blog/campos-condicionais-formulario-sistema-aceite/', '0a70dd14c6ce8c2f3308b1100275c7dd430e067b013a9102e3271ec15d0060e7', ['torno-campos-condicionais-matriz.svg', 'torno-formulario-duas-respostas.svg']],
  ['torno-artigo-pt-20261105-nfe-ibs-cbs', '/blog/nfe-reforma-tributaria-ibs-cbs-sistema-aceite/', '2dc47a41f50ffe6bb18735d50b9b5e35006f5a695629d033609854ed23496814', ['torno-nfe-regua-datas.svg', 'torno-nfe-dois-carimbos.svg']],
  ['torno-artigo-pt-20261106-versionamento-api', '/blog/versionamento-api-integracao-aceite/', '219f36885fb9abafa1bc54456930e1ac928aeac9f1e75ca4fb397ce64b380f2e', ['torno-versoes-ponte.svg', 'torno-versoes-lupa.svg']],
  ['torno-artigo-pt-20261106-dados-maquina-erp', '/blog/dados-maquina-erp-integracao-opc-ua/', '48c1d76d3d7a2fe1b82f0d06928ee813ef63dbd50525022832ed5b443a919bc2', ['torno-dados-maquina-lentes.svg', 'torno-dados-maquina-ficha.svg']],
  ['torno-artigo-pt-20261106-lgpd-pedido-titular', '/blog/lgpd-pedido-titular-sistema-aceite/', '918aa3c87a92dc51a09e031783e2d48a3d2a08ee46d560d46fe378158e4d343e', ['torno-lgpd-camadas.svg', 'torno-lgpd-envelope-resposta.svg']],
  ['torno-artigo-pt-20261107-conciliacao-bancaria', '/blog/conciliacao-bancaria-sistema-extrato-aceite/', 'f383bc496ce03fca459dcb1b0bef8061154f6532c5ad3960ae8fb8dc08bd8670', ['torno-conciliacao-encaixe.svg', 'torno-conciliacao-bandejas.svg']],
  ['torno-artigo-pt-20261109-comissao-vendedores', '/blog/comissao-vendedores-sistema-regras-aceite/', 'c73df8600220ec4b030e2de9dc3a5c1908b5e0bfe9ed790a3dea2c1eb31d7dc9', ['torno-comissao-faixas.svg', 'torno-comissao-extrato.svg']],
  ['torno-artigo-pt-20261109-pix-automatico', '/blog/pix-automatico-cobranca-recorrente-sistema-aceite/', '87061af943d3bfb3eba0391b203872d129a79e705e30813b7234138bc39ca1eb', ['torno-pix-regua-parcela.svg', 'torno-pix-tres-chaves.svg']],
  ['torno-artigo-pt-20261109-marketplace-estoque', '/blog/integracao-marketplace-estoque-pedidos-aceite/', 'df94467a044b012a5532fdab89680b9ffa1fa62bdd911b563a17388099cce143', ['torno-marketplace-camadas-estoque.svg', 'torno-marketplace-ultima-unidade.svg']],
  ['torno-artigo-pt-20261110-estoque-lote-validade', '/blog/estoque-lote-validade-fefo-sistema-aceite/', '700a6bf180041a29fcbb8c39a3c233855d10ea7234afb856de994a5ad3803fb3', ['torno-lote-etiqueta-gs1.svg', 'torno-lote-arvore-rastreio.svg']],
  ['torno-artigo-pt-20261110-sla-horas-uteis', '/blog/sla-horas-uteis-sistema-chamados-aceite/', 'ec712d21f7067e66a267dfd6cbe956cc9fadc8c6b4927352a1de963da8d2e44e', ['torno-sla-regua-semana.svg', 'torno-sla-cronometro-estados.svg']],
  ['torno-artigo-pt-20261110-cnpj-alfanumerico', '/blog/cnpj-alfanumerico-sistema-adaptar-testar/', '40a19ff4c2637380e9493ddae0182c0bcbea663c91d47dc450ecf783fb12fa2a', ['torno-cnpj-mapa-sistema.svg', 'torno-cnpj-calculo-dv.svg']],
  ['torno-artigo-pt-20261111-nfse-nacional', '/blog/nfse-padrao-nacional-sistema-integracao-aceite/', '58c551667daf63ee3d0ad51a0e72fe44ef78ae227d5fdcca9fc8f76be4424a49', ['torno-nfse-dois-caminhos.svg', 'torno-nfse-vida-da-nota.svg']],
  ['torno-artigo-pt-20261111-cadastro-duplicado', '/blog/cadastro-duplicado-clientes-sistema-mesclar-aceite/', 'ca54175484cadd4d7f71c1331167c15b7f99bc98109fa64111ef947f2189457d', ['torno-duplicado-diferencas.svg', 'torno-duplicado-rios-mesclagem.svg']],
  ['torno-artigo-pt-20261111-documentos-pdf', '/blog/gerar-documentos-pdf-sistema-modelos-aceite/', '9ad79625b01fd517f024488b6f1708f519ec50915d56f325df6cfe20a2c98fcf', ['torno-pdf-fotografia-emissao.svg', 'torno-pdf-folha-quebra.svg']],
  ['torno-artigo-pt-20261112-tabela-precos-descontos', '/blog/tabela-precos-cliente-descontos-sistema-aceite/', '326057629f799c012a8610893049e3e06655928befa076986fb3a0184034e4a1', ['torno-precos-pilha-peneiras.svg', 'torno-precos-etiqueta-pedido.svg']],
  ['torno-artigo-pt-20261112-devolucao-troca', '/blog/devolucao-troca-mercadoria-sistema-aceite/', '50b04c228eb83706480e9543e1d714e8e89d5ba0cf935480d66b43c39a9949a0', ['torno-devolucao-bancada-conferencia.svg', 'torno-devolucao-recibo-canhotos.svg']],
  ['torno-artigo-pt-20261112-inventario-contagem', '/blog/inventario-contagem-estoque-sistema-aceite/', '8a1b2a16c399d4a9306e516b34a974c100f45b4dafe39150fab88bbbff70908f', ['torno-inventario-estante-relogio.svg', 'torno-inventario-ficha-cega.svg']],
  ['torno-artigo-pt-20261113-assistente-ia-documentos', '/blog/assistente-ia-documentos-internos-testar-respostas/', 'e0ecafc131296a33929355cbd5a6bfb3a92e088d963b8df4f9dce2e43bd60813', ['torno-assistente-arquivo-vigente.svg', 'torno-assistente-boletim-prova.svg']],
  ['torno-artigo-pt-20261113-oee-sistema', '/blog/oee-sistema-calculo-definicoes-aceite/', '8ed5607fb42df4393215b6e48cc75a480375428609c8d766001d982b341f22bd', ['torno-oee-manometro-tres-regras.svg', 'torno-oee-ampulheta-turno.svg']],
  ['torno-artigo-pt-20261113-manutencao-preventiva-sistema', '/blog/manutencao-preventiva-sistema-mtbf-mttr-aceite/', '70a3c1a6083a6f8e3e24a8f7729a7bebf9934de61958c231233ded61318c809d', ['torno-preventiva-horimetro-calendario.svg', 'torno-preventiva-linha-tempo-mtbf.svg']],
  ['torno-artigo-pt-20261116-nao-conformidade-sistema', '/blog/nao-conformidade-rnc-sistema-acao-corretiva-aceite/', '8f1e9140350faaa5206842a9aa443dfc4f343d31f842c2fc1c920f457f3ebb4b', ['torno-rnc-etiqueta-segregado.svg', 'torno-rnc-carimbos-disposicao.svg']],
  ['torno-artigo-pt-20261116-estrutura-produto-bom', '/blog/estrutura-produto-bom-sistema-aceite/', '2410a79d390863c7997d5384181dd7d23a83e427c1b51d467272a8b09eb176ae', ['torno-bom-vista-explodida-baloes.svg', 'torno-bom-regua-revisoes-op.svg']],
  ['torno-artigo-pt-20261116-mrp-necessidade-materiais', '/blog/mrp-calculo-necessidade-materiais-sistema-aceite/', 'b846764710fa74688c224913e4a60d1808ce038d7b473dba0ef98909d744a954', ['torno-mrp-registro-caderno.svg', 'torno-mrp-serrote-estoque-projetado.svg']],
  ['torno-artigo-pt-20261117-programacao-producao', '/blog/programacao-producao-sequenciamento-capacidade-sistema-aceite/', '3762833fbb8912e2c330e2ff71db49afce1c2dcd9d42726dfa3b4d1b44516ed4', ['torno-programacao-quadro-magnetico.svg', 'torno-programacao-trem-setups.svg']],
  ['torno-artigo-pt-20261117-industrializacao-terceiros', '/blog/industrializacao-terceiros-remessa-retorno-sistema-aceite/', 'e4814dbdc3b15f0e55c5b2257aa844a1c1900c1ff42106c67923b0414ce32167', ['torno-industrializacao-extrato-terceiros.svg', 'torno-industrializacao-rota-balanca.svg']],
  ['torno-artigo-pt-20261117-orcamento-usinagem', '/blog/orcamento-usinagem-cotacao-pecas-sistema-aceite/', '08416c1d2a2317e96a194db6f59aeb33a925890926392def4721b8d90543be21', ['torno-orcamento-barra-cortes.svg', 'torno-orcamento-preco-quantidade.svg']],
  ['torno-artigo-pt-20261118-calibracao-instrumentos', '/blog/calibracao-instrumentos-medicao-sistema-aceite/', 'da8cd73ed0336f5848f6bec589c6b792429c07682e93c54761184c04fd08345e', ['torno-calibracao-faixa-ema.svg', 'torno-calibracao-janela-impacto.svg']],
  ['torno-artigo-pt-20261118-inspecao-recebimento', '/blog/inspecao-recebimento-amostragem-nqa-sistema-aceite/', 'ef4cfb700aadd26f8c4d3330bbce2a1df6de389bc212c7ca1e2ab5b875538ba1', ['torno-inspecao-grade-amostra.svg', 'torno-inspecao-chave-regimes.svg']],
  ['torno-artigo-pt-20261118-kanban-producao', '/blog/kanban-producao-cartoes-reposicao-sistema-aceite/', 'd312ad91029378ee26423b63972f2b24b4370d28f4d6de301799c221d4cd5b55', ['torno-kanban-planta-circuitos.svg', 'torno-kanban-cartao-substituido.svg', 'torno-kanban-quadro-redimensionamento.svg']],
  ['torno-artigo-pt-20261119-cep-cartas-controle', '/blog/cep-controle-estatistico-processo-cartas-sistema-aceite/', '0ff9eb020e15f51c2dcf7f5dc5c1d7cb6ae11bdbc1161fa0543027e528100391', ['torno-cep-carta-xbar-r.svg', 'torno-cep-duas-reguas.svg', 'torno-cep-registro-reacao.svg']],
  ['torno-artigo-pt-20261119-custo-producao', '/blog/custo-producao-padrao-real-rateio-sistema-aceite/', '0ca73dd38076983f1409277f26d7566f993ac66feaf774a65af42ce56f370da8', ['torno-custo-cascata-variacoes.svg', 'torno-custo-balde-capacidade.svg', 'torno-custo-ordem-corte.svg']],
  ['torno-artigo-pt-20261119-avaliacao-fornecedores', '/blog/avaliacao-fornecedores-iqf-homologacao-sistema-aceite/', '6c89223de1328a30c05aea8cb45bde8093ed50f7248e06ba8f5d75084f9567ae', ['torno-fornecedores-boletim-iqf.svg', 'torno-fornecedores-validade-documentos.svg', 'torno-fornecedores-semaforo-situacoes.svg']],
  ['torno-artigo-pt-20261120-apontamento-producao', '/blog/apontamento-producao-chao-fabrica-sistema-aceite/', '15d3d2b0e3993488084ee86239c1b7274dbbaa78067efe40f5ed759d885e8403', ['torno-apontamento-regua-turno.svg', 'torno-apontamento-razao-pecas.svg', 'torno-apontamento-pilhas-consumo.svg']],
  ['torno-artigo-pt-20261120-regua-cobranca', '/blog/regua-cobranca-inadimplencia-sistema-aceite/', '34c8a2ee3bde6eb256fc18d4699f108f3358d0cc81acf459da4bae7cf7d4edda', ['torno-cobranca-mostrador-regua.svg', 'torno-cobranca-interruptores.svg', 'torno-cobranca-titulo-corte.svg', 'torno-cobranca-escada-decisao.svg']],
  ['torno-artigo-pt-20261120-reajuste-contratos', '/blog/reajuste-contratos-indice-ipca-igpm-sistema-aceite/', '0d62f4a1b9292d1fa44d5c4b8d15693915db7918e1a9e4ba46b8e1c42322fbe0', ['torno-reajuste-ampulheta-defasagem.svg', 'torno-reajuste-conta-certo-errado.svg', 'torno-reajuste-calendario-aniversarios.svg', 'torno-reajuste-indice-negativo-trilhos.svg']],
  ['torno-artigo-pt-20261123-conferencia-nfe-pedido', '/blog/conferencia-nfe-entrada-pedido-compra-sistema-aceite/', '086a724624e7ac5f8d6b81184e475f5c5d3b6f5c52734eeed1ad3021df9afeae', ['torno-conferencia-tres-vias-sobrepostas.svg', 'torno-conferencia-balanca-quantidade.svg', 'torno-conferencia-matriz-tolerancias.svg']],
  ['torno-artigo-pt-20261123-separacao-pedidos-expedicao', '/blog/separacao-pedidos-conferencia-expedicao-sistema-aceite/', '7dec6c31f0fbc649102035ddb2b29fa607188d334ef3839c02268c808453c0fd', ['torno-separacao-planta-rota.svg', 'torno-separacao-raio-x-volume.svg', 'torno-separacao-docas-romaneio.svg']],
  ['torno-artigo-pt-20261123-boleto-registro-remessa-retorno', '/blog/boleto-sistema-remessa-retorno-cnab-aceite/', 'c4a723fd4f02d02205ad9730c09e7c4afdb83ef355c45065ce270f6ce5c6227e', ['torno-boleto-anatomia.svg', 'torno-boleto-matriz-retorno.svg', 'torno-boleto-trilhos-titulo.svg']],
  ['torno-artigo-pt-20261124-certificado-digital-a1-sistema', '/blog/certificado-digital-a1-vencimento-sistema-aceite/', '30b5fdbe852d29df418e7c5db2f1dcec508620a693bab3f8407bc0d909fb032c', ['torno-certificado-cofre-chaveiro.svg', 'torno-certificado-arvore-falha.svg', 'torno-certificado-linha-validade.svg']],
  ['torno-artigo-pt-20261124-ordem-servico-assistencia-tecnica', '/blog/ordem-servico-assistencia-tecnica-sistema-aceite/', '94d4497e8916b41fe55622641774d98be0420dd21c35b0e0113d915bfb6a1176', ['torno-os-anatomia-ordem.svg', 'torno-os-mapa-dia-tecnico.svg', 'torno-os-relogio-garantia.svg']],
  ['torno-artigo-pt-20261124-requisicao-cotacao-compras', '/blog/requisicao-cotacao-pedido-compra-sistema-aceite/', '2505dd6d9b518ede387f98e35b661efb82fdc67b2a02219f1308ae3c588efd8e', ['torno-compras-envelopes-abertura.svg', 'torno-compras-balanca-propostas.svg', 'torno-compras-escada-alcadas.svg']],
  ['torno-artigo-pt-20261125-controle-epi-ficha-entrega', '/blog/controle-epi-ficha-entrega-sistema-aceite/', 'a8c86384191d0858f15c1965554d627a09810a1f246f4b1695c4fb69a6d85848', ['torno-epi-recibo-entrega.svg', 'torno-epi-silhueta-mudanca-funcao.svg', 'torno-epi-escaninhos-tamanhos.svg']],
  ['torno-artigo-pt-20261125-gestao-frota-veiculos', '/blog/gestao-frota-abastecimento-multas-sistema-aceite/', 'cb918f3a97bfdaf160bb3931b45d30e05a0f1e0951f0346b5a66f476a5043a16', ['torno-frota-envelope-prazo.svg', 'torno-frota-bomba-consumo.svg', 'torno-frota-parabrisa-documentos.svg']],
  ['torno-artigo-pt-20261125-ponto-eletronico-rep-p', '/blog/ponto-eletronico-rep-p-portaria-671-sistema-aceite/', '8e252e611653aa7c8cb35b6ca1d5bdc4cde30a2514d82b5a63fbd593596cf9f3', ['torno-ponto-fita-tratamento.svg', 'torno-ponto-cartao-semana.svg', 'torno-ponto-raio-geolocalizacao.svg']],
  ['torno-artigo-pt-20261126-controle-patrimonial-ativo-imobilizado', '/blog/controle-patrimonial-ativo-imobilizado-sistema-aceite/', '93d5a9e1a8c5ce0204971c2307d1dace93942e0a8b667d152cb2af619849cfb9', ['torno-patrimonio-grafico-contabil-fiscal.svg', 'torno-patrimonio-planta-inventario.svg', 'torno-patrimonio-plaqueta-ficha-vida.svg']],
  ['torno-artigo-pt-20261126-controle-ferias-sistema', '/blog/controle-ferias-periodo-aquisitivo-sistema-aceite/', '8b110922dd06963792a13091d7bde05bb12c1e3cf15d873cba4a49d2c93e4d94', ['torno-ferias-regua-dois-anos.svg', 'torno-ferias-calendario-abril-2027.svg', 'torno-ferias-quebra-cabeca-dias.svg']],
  ['torno-artigo-pt-20261126-reembolso-despesas-sistema', '/blog/reembolso-despesas-funcionarios-sistema-aceite/', 'd892bcd0799f50fc51b25c2d9b09a6688caf193dda07be1911e3606bf508c7c6', ['torno-reembolso-balanca-adiantamento.svg', 'torno-reembolso-cupom-anotado.svg', 'torno-reembolso-mapa-quilometragem.svg']],
  ['torno-artigo-pt-20261127-controle-treinamentos-nr-sistema', '/blog/controle-treinamentos-nr-validade-reciclagem-sistema-aceite/', 'db689256f21024bb6796f691fb658d65fc9e103867c9e114b65f16e7130bdc4c', ['torno-treinamentos-matriz-calor.svg', 'torno-treinamentos-semaforo-escala.svg', 'torno-treinamentos-cracha-habilitacoes.svg']],
  ['torno-artigo-pt-20261127-controle-documentos-sistema', '/blog/controle-documentos-qualidade-lista-mestra-sistema-aceite/', '3a3df85ccc4265ee7117713cd296de11988e129e8b2ef074059dfc19874d2cce', ['torno-documentos-arvore-revisoes.svg', 'torno-documentos-carimbos-copias.svg', 'torno-documentos-gaveteiro-estados.svg']],
  ['torno-artigo-pt-20261127-gestao-contratos-vencimento', '/blog/gestao-contratos-vencimento-renovacao-sistema-aceite/', '8fe8a6e495f26b1aa6e3ef6723cd689a9eda2023f81db948d7dcb1c9f66b04bc', ['torno-contratos-trilho-renovacao.svg', 'torno-contratos-despertadores-aviso.svg', 'torno-contratos-pasta-sanfonada.svg']],
  ['torno-artigo-pt-20261130-gestao-residuos-mtr-sistema', '/blog/gestao-residuos-mtr-sinir-cdf-sistema-aceite/', '046b2ad98cdff78a97a45343c4c1c80b31c07303f84dbe12033418f43abd0620', ['torno-residuos-corte-patio.svg', 'torno-residuos-espeto-conciliacao.svg', 'torno-residuos-grafico-cdf-pendente.svg']],
  ['torno-artigo-pt-20261130-controle-visitantes-portaria-sistema', '/blog/controle-visitantes-prestadores-portaria-sistema-aceite/', 'd8d868984e90cfc1c7cedc66c22b939d1f6b47fdceef259b29e169a13ebe7681', ['torno-visitantes-aneis-zonas.svg', 'torno-visitantes-quadro-evacuacao.svg', 'torno-visitantes-faixas-retencao.svg']],
  ['torno-artigo-pt-20261130-timesheet-horas-projeto-sistema', '/blog/timesheet-horas-projeto-sistema-aceite/', '62364954dab0b53fc7a10b7bbb8b10c01f1a7ed39140998455ba76ddbcc92bc7', ['torno-timesheet-grade-semanal.svg', 'torno-timesheet-cascata-faturamento.svg', 'torno-timesheet-burnup-orcado.svg']],
  ['torno-artigo-pt-20261201-diario-obra-rdo-sistema', '/blog/diario-de-obra-rdo-sistema-aceite/', '7eed366fa3c9c461ce22c931f1e1cc861ab5bbb50af6dcc647fa877272c2ab83', ['torno-rdo-pagina-carimbo-adendo.svg', 'torno-rdo-planta-fotos-conflito.svg', 'torno-rdo-pilha-camadas.svg']],
  ['torno-artigo-pt-20261201-auditoria-frete-cte-sistema', '/blog/auditoria-frete-cte-conferencia-sistema-aceite/', '00ba3e13ba547385cac11a2e869ce64e9a30c9ecfb4d63c7cd5dc5f876842b05', ['torno-frete-recibo-dissecado.svg', 'torno-frete-genealogia-documentos.svg', 'torno-frete-bandejas-fatura.svg']],
  ['torno-artigo-pt-20261201-locacao-equipamentos-sistema', '/blog/locacao-equipamentos-sistema-contratos-aceite/', 'b18712711547abb2e62dac932aea5f8fe3838d27f4675ee2321046ad01e47747', ['torno-locacao-calendario-ocupacao.svg', 'torno-locacao-etiqueta-vistoria.svg', 'torno-locacao-medicao-modulos-dia.svg']],
  ['torno-artigo-pt-20261202-comprovante-entrega-digital', '/blog/comprovante-entrega-canhoto-digital-sistema-aceite/', 'bb873770986a1a1238c30ccaf4510086360f7c4363cf449c30a13f93494b03a2', ['torno-pod-tela-motorista.svg', 'torno-pod-danfe-canhoto-registro.svg', 'torno-pod-mapa-rota-ocorrencias.svg']],
  ['torno-artigo-pt-20261202-pagamento-fornecedores-lote', '/blog/pagamento-fornecedores-lote-cnab-pix-sistema-aceite/', '76fe7550e1023b42bb60e853df525963d48bde94b90e1cda7f893a096f0afb5f', ['torno-pagforn-matriz-segregacao.svg', 'torno-pagforn-boleto-legitimo-adulterado.svg', 'torno-pagforn-esteira-lote.svg']],
  ['torno-artigo-pt-20261202-agendamento-docas', '/blog/agendamento-docas-recebimento-sistema-aceite/', '0485c2ea015120f1930b16c00f2db5c5887cdf098b8fb1de9551f426db75cb84', ['torno-docas-estados-agendamento.svg', 'torno-docas-regua-permanencia.svg', 'torno-docas-grade-janelas.svg']],
  ['torno-artigo-pt-20261203-balanca-rodoviaria', '/blog/balanca-rodoviaria-pesagem-integracao-sistema-aceite/', '3d3dbc9a228c686e7607823f40e6f338a9258946728dc855f27e6236841aae89', ['torno-balanca-ticket-anotado.svg', 'torno-balanca-integracao-indicador.svg', 'torno-balanca-divergencias-dia.svg']],
  ['torno-artigo-pt-20261203-enderecamento-estoque', '/blog/enderecamento-estoque-armazem-sistema-aceite/', 'ada1d1cbad8c251bde1923b8455aa56d44564379c10f91ea1372e192c24de377', ['torno-enderecamento-planta-codigo.svg', 'torno-enderecamento-predios-capacidade.svg', 'torno-enderecamento-funil-sugestao.svg']],
  ['torno-artigo-pt-20261203-mdfe-manifesto', '/blog/mdfe-manifesto-emissao-encerramento-sistema-aceite/', '08ca6b4d9ef02afbc3a4d3c3a10cbe984d61244efda8f6c4519f61b44ea65308', ['torno-mdfe-mapa-percurso.svg', 'torno-mdfe-painel-pendencias.svg', 'torno-mdfe-trilho-prazos.svg']],
  ['torno-artigo-pt-20261204-roteirizacao-entregas', '/blog/roteirizacao-entregas-rotas-sistema-aceite/', '51dc5a8b467caf72e05cd3f87942880f753c1d31de49426c4ace9493193b4f95', ['torno-roteirizacao-bau-carregamento.svg', 'torno-roteirizacao-cronograma-rotas.svg', 'torno-roteirizacao-planejado-realizado.svg']],
  ['torno-artigo-pt-20261204-controle-paletes', '/blog/controle-paletes-vale-palete-saldo-sistema-aceite/', '2f83f349122a133daf5f2a540d57d703c5139bfc8eb083ffbf12f066a6354f78', ['torno-paletes-extrato-conta.svg', 'torno-paletes-fluxo-fisico-documental.svg', 'torno-paletes-saldos-idade.svg']],
  ['torno-artigo-pt-20261207-controle-lacres', '/blog/controle-lacres-carga-sistema-aceite/', '42e7bf72d0b7e87f4092fbb3eda883c63828a0abb025c0f4a8337c4ba46d0e46', ['torno-lacres-anatomia-numero.svg', 'torno-lacres-cadeia-custodia.svg', 'torno-lacres-matriz-chegada.svg']],
  ['torno-artigo-pt-20261207-previsao-demanda', '/blog/previsao-demanda-acuracidade-sistema-aceite/', 'c80af619813d7422c091a0e36a2a19327c6059e04baed7b8477dacd2f2884209', ['torno-previsao-degraus-historico.svg', 'torno-previsao-placar-erro.svg', 'torno-previsao-versoes-novembro.svg']],
  ['torno-artigo-pt-20261208-bloco-k', '/blog/bloco-k-sped-producao-estoque-sistema-aceite/', '31b7cdc30140f5f483e2368389477b64fa853608da727a968c01d38d4b52f556', ['torno-blocok-balanco-chapa.svg', 'torno-blocok-correcao-periodo.svg', 'torno-blocok-mapa-registros.svg']],
  ['torno-artigo-pt-20261207-controle-ferramentas', '/blog/controle-ferramentas-corte-ferramentaria-sistema-aceite/', 'e09ea578bf8329b6f3390905e664bf2794b46427e1ab373cfaf756490c8ebd60', ['torno-ferramentas-ciclo-vida.svg', 'torno-ferramentas-reafiacao-custo.svg', 'torno-ferramentas-tela-retirada.svg']],
  ['torno-artigo-pt-20261208-estoque-consignacao', '/blog/estoque-consignacao-saldo-cliente-sistema-aceite/', '5cffa7bd5528ba87b544a0bc918c0449f93e006d4a44875e7fec8586771c2842', ['torno-consignacao-conciliacao-inventario.svg', 'torno-consignacao-idade-saldo.svg', 'torno-consignacao-raias-ciclo.svg']],
  ['torno-artigo-pt-20261209-limite-credito', '/blog/limite-credito-clientes-bloqueio-pedidos-sistema-aceite/', '21f47dcde804114f8d9ff56e0de0af3381b9679dfd2fd6a484bad5b326a890cc', ['torno-credito-exposicao-limite.svg', 'torno-credito-portoes-bloqueio.svg']],
  ['torno-artigo-pt-20261209-exames-ocupacionais-aso', '/blog/exames-ocupacionais-aso-pcmso-sistema-aceite/', 'd72b9a6080d088e8e3d4a0a0869f31e78bbb45464e5e9293f2b990c00ed2f787', ['torno-aso-calendario-exames.svg', 'torno-aso-camadas-visibilidade.svg']],
  ['torno-artigo-pt-20261209-gestao-energia-industria', '/blog/gestao-energia-industria-demanda-fatura-sistema-aceite/', '63ce984d568cc74415d83cc78474ab68005274c76f2a13ed7c611eb48b41cbab', ['torno-energia-curva-carga-dia.svg', 'torno-energia-fatura-conferida.svg', 'torno-energia-rateio-centros.svg']],
  ['torno-artigo-pt-20261210-permissao-trabalho', '/blog/permissao-trabalho-pt-risco-sistema-aceite/', '1a9fabc9d036ad6c9d9e9ee6eb13a9bd49e0d9f08bfe3f4784899e3ac472ca80', ['torno-pt-linha-tempo-turno.svg', 'torno-pt-matriz-conflitos.svg', 'torno-pt-portoes-prerequisitos.svg']],
  ['torno-artigo-pt-20261210-portal-b2b-pedidos', '/blog/portal-b2b-pedidos-clientes-sistema-aceite/', 'fcc9d2985d08ae4d627acdb654fdcdae397f6c6e8c43499607866018b573c103', ['torno-b2b-linha-pedido-erp.svg', 'torno-b2b-matriz-papeis-cliente.svg', 'torno-b2b-tela-carrinho.svg']],
  ['torno-artigo-pt-20261210-admissao-funcionarios', '/blog/admissao-funcionarios-esocial-sistema-aceite/', '41f260e46b3bfacc030efd3000e99910909d2e6f6bb814e8395e8dba5bee9e3d', ['torno-admissao-quadro-etapas.svg', 'torno-admissao-gantt-prazo.svg', 'torno-admissao-ficha-pedir-nao-pedir.svg']],
  ['torno-artigo-pt-20261211-certificado-qualidade-lote', '/blog/certificado-qualidade-lote-cliente-sistema-aceite/', '9bcf0842a24d4a49eacb17402e70c9c8f1b4a8946a8e2c7f4bbde86ab494218d', ['torno-certificado-venn-origem.svg', 'torno-certificado-faixas-cliente.svg', 'torno-certificado-revisao-diff.svg']],
  ['torno-artigo-pt-20261211-controle-orcamentario', '/blog/controle-orcamentario-orcado-realizado-centro-custo-sistema-aceite/', '42e252a9839b804034b6714bbef6837d3fbd1ccd9279b9dc061fd3f51329f981', ['torno-orcamento-verba-termometro.svg', 'torno-orcamento-verba-cascata.svg', 'torno-orcamento-virada-ano.svg']],
  ['torno-artigo-pt-20261211-fds-produtos-quimicos', '/blog/fds-fispq-produtos-quimicos-gestao-sistema-aceite/', '45b9ba5caae6afac74d313925c7bf0de3821a1abf7d613703ca57f0f0f2381a7', ['torno-fds-planta-locais.svg', 'torno-fds-ciclo-revisao.svg', 'torno-fds-tablet-ponto-uso.svg']],
  ['torno-artigo-pt-20261214-boletim-medicao-servicos', '/blog/boletim-medicao-servicos-terceiros-sistema-aceite/', 'bfcf286cdab353d8a7f117036bd5a3c6627f4912b26adfc66d22d850810ccc08', ['torno-medicao-tela-boletim.svg', 'torno-medicao-saldo-colunas.svg', 'torno-medicao-fita-valores.svg']],
  ['torno-artigo-pt-20261214-licencas-ambientais-condicionantes', '/blog/licencas-ambientais-condicionantes-prazos-sistema-aceite/', '973359c303bd4e87c287e547b69991de29be4621e98ee2a509a1dd0da09e677e', ['torno-licencas-ficha-condicionantes.svg', 'torno-licencas-linha-tempo-renovacao.svg', 'torno-licencas-calendario-obrigacoes.svg']],
  ['torno-artigo-pt-20261214-auditoria-interna-qualidade', '/blog/auditoria-interna-iso-9001-programa-constatacoes-sistema-aceite/', 'bdffb6bc19fa937590f8a7c9a6b2a8c523eb12d9fcd3b366baa66201227eb6d3', ['torno-auditoria-mapa-programa.svg', 'torno-auditoria-prancheta-evidencias.svg', 'torno-auditoria-fluxo-constatacoes.svg']],
  ['torno-artigo-pt-20261215-revisao-acessos', '/blog/revisao-acessos-usuarios-segregacao-funcoes-sistema-aceite/', '3af273b9c356c19759e7966d41ffb09ba1f02b7285080e75ad26165c54b46b23', ['torno-acessos-campanha-gantt.svg', 'torno-acessos-matriz-conflitos.svg', 'torno-acessos-fluxo-decisoes.svg']],
  ['torno-artigo-pt-20261215-acidente-trabalho-cat', '/blog/acidente-trabalho-cat-s2210-investigacao-sistema-aceite/', 'fa938087900845aff9c88f3eabe9db5a5f1af5012cfeb520ecb313d4160bdade', ['torno-acidente-cartao-relogio.svg', 'torno-acidente-quadro-estados.svg', 'torno-acidente-arvore-causas.svg']],
  ['torno-artigo-pt-20261215-nr13-caldeiras-vasos-pressao', '/blog/nr13-caldeiras-vasos-pressao-inspecao-sistema-aceite/', '025f7e459ff299316c570e88135310e72d723f047782ac239f758f34e08421cb', ['torno-nr13-placa-anotada.svg', 'torno-nr13-regua-prazos.svg', 'torno-nr13-funil-recomendacoes.svg']],
  ['torno-artigo-pt-20261216-efd-reinf-retencoes', '/blog/efd-reinf-retencoes-servicos-tomados-sistema-aceite/', 'c94f38226f83d5cf501c8e28419b434e4b58e372aa28d08cccda43fd4fa4d87b', ['torno-reinf-anatomia-nota.svg', 'torno-reinf-trilho-eventos.svg', 'torno-reinf-arvore-retencoes.svg']],
  ['torno-artigo-pt-20261216-duimp-importacao', '/blog/duimp-importacao-catalogo-produtos-sistema-aceite/', 'da7f4fe35587ab544254beb97b20334cb7b6d33a7781d6b473a3589930d1aa90', ['torno-duimp-mapa-dependencias.svg', 'torno-duimp-sequencia-portal.svg', 'torno-duimp-matriz-prontidao.svg']],
  ['torno-artigo-pt-20261216-s2240-ppp-eletronico', '/blog/s2240-ppp-eletronico-condicoes-ambientais-sistema-aceite/', '1aeb9873648def952105396f029b065ab2c65d8dc606774498cb5f7757c0b049', ['torno-s2240-funil-laudo-evento.svg', 'torno-s2240-planta-ambientes.svg', 'torno-s2240-linha-tempo-versoes.svg']],
  ['torno-artigo-pt-20261217-siproquim-produtos-quimicos-controlados', '/blog/siproquim-produtos-quimicos-controlados-mapas-sistema-aceite/', '971304780d610c8885982bb363e030d58f0395033f5cfd36882e989d6d06ea3a', ['torno-siproquim-frasco-cadastro.svg', 'torno-siproquim-fluxo-documentos-mapa.svg', 'torno-siproquim-tanque-balanco-mes.svg']],
  ['torno-artigo-pt-20261217-rapp-ibama-relatorio-anual', '/blog/rapp-ibama-relatorio-anual-dados-sistema-aceite/', '3d88674650b5c882bcecb26e4f90b34457092150da625b46a076494384e456ca', ['torno-rapp-formulario-origem-campos.svg', 'torno-rapp-calendario-ano-base.svg', 'torno-rapp-balanco-massa-aco.svg']],
  ['torno-artigo-pt-20261217-drawback-suspensao-ato-concessorio', '/blog/drawback-suspensao-ato-concessorio-controle-sistema-aceite/', '28403dd2e3f219841a6354b1c081875b7c12ce959feabfa501bcd7af88ba8295', ['torno-drawback-extrato-saldo-ato.svg', 'torno-drawback-vinculos-documentos.svg', 'torno-drawback-linha-tempo-prazos.svg']],
  ['torno-artigo-pt-20261218-inventario-emissoes-gee-dados-atividade', '/blog/inventario-emissoes-gee-dados-atividade-sistema-aceite/', '425f775d9e38fe38869d28bf78f408a9fe28d732cc0792d3bec29cffdea474d1', ['torno-gee-mapa-documento-tco2e.svg', 'torno-gee-ficha-fator-emissao.svg', 'torno-gee-barras-escopos-fontes.svg']],
  ['torno-artigo-pt-20261218-ppap-aprovacao-peca-producao', '/blog/ppap-aprovacao-peca-producao-sistema-aceite/', '44d30f2e9ee9cebf1601128501bd6674c7ab7422f07b7fb848bc3ccc9de954d4', ['torno-ppap-dossie-abas.svg', 'torno-ppap-psw-anotado.svg', 'torno-ppap-estados-submissao.svg']],
  ['torno-artigo-pt-20261218-plr-participacao-lucros-resultados', '/blog/plr-participacao-lucros-resultados-calculo-sistema-aceite/', '58a347e64911e61e34664b4771f62bbb435211e88a351efc9e0958eee4c3e172', ['torno-plr-cascata-fator.svg', 'torno-plr-regua-ano-civil.svg', 'torno-plr-memoria-calculo.svg']],
  ['torno-artigo-pt-20261221-expedicao-produtos-perigosos', '/blog/expedicao-produtos-perigosos-transporte-sistema-aceite/', '3a9d520e8bd31be3ce1fb967fa94b32f1620ff197bb4d473ce7b711bf674efe6', ['torno-perigosos-matriz-carregamento.svg', 'torno-perigosos-carga-limite.svg', 'torno-perigosos-cancela-liberacao.svg']],
  ['torno-artigo-pt-20261221-gestao-mudancas-moc', '/blog/gestao-mudancas-moc-processo-industrial-sistema-aceite/', '5b280d760003d30f4eda10c6d6fc5bfed8bb97804172fbaef7e5aba574d53403', ['torno-moc-formulario-pedido.svg', 'torno-moc-raias-disciplinas.svg', 'torno-moc-temporarias-semaforo.svg']],
  ['torno-artigo-pt-20261221-fmea-processo-plano-controle', '/blog/fmea-processo-plano-controle-sistema-aceite/', '973d8e31d1aff26e96d580f02e63cd00c384cd912fb361254162b45772f0f32c', ['torno-fmea-mesmo-npr-ap-oposto.svg', 'torno-fmea-cadeia-plano-instrucao.svg', 'torno-fmea-linha-tempo-gatilhos.svg']],
  ['torno-artigo-pt-20261222-pgr-inventario-riscos-plano-acao', '/blog/pgr-inventario-riscos-plano-acao-nr-1-sistema-aceite/', '0403e18a3ce3d62c2f9ebe394948da3e9514c42084e9ff3dc80ce2452a211bf2', ['torno-pgr-linha-inventario-aninhada.svg', 'torno-pgr-gatilhos-radial.svg', 'torno-pgr-supressao-grupo-pequeno.svg']],
  ['torno-artigo-pt-20261222-apuracao-assistida-cbs', '/blog/apuracao-assistida-cbs-conferencia-erp-sistema-aceite/', '8124081c1bcbe992f91335087312170f45d1ab9d1482991c09d1db01525a2f68', ['torno-cbs-calendario-abril.svg', 'torno-cbs-mesa-triagem.svg', 'torno-cbs-cascata-diferencas.svg']],
  ['torno-artigo-pt-20261222-documentacao-terceirizados', '/blog/controle-documentacao-terceirizados-pagamento-sistema-aceite/', '1f52061c552b98559977f3351cd69d9443c8c3cba659eb9cf0f0613911ba8c21', ['torno-terceiros-folha-chamada.svg', 'torno-terceiros-regua-certidao.svg', 'torno-terceiros-fluxo-pendencia.svg']],
  ['torno-artigo-pt-20261223-ciot-piso-minimo-vale-pedagio', '/blog/ciot-piso-minimo-frete-vale-pedagio-sistema-aceite/', 'f37f495c4417fecc73ca290df07025b67ed23069fbfb22ee4f3d0dee9ec57359', ['torno-ciot-placa-quem-gera.svg', 'torno-ciot-pedagio-embutido.svg', 'torno-ciot-regua-viagem.svg']],
  ['torno-artigo-pt-20261223-eudr-rastreabilidade', '/blog/eudr-rastreabilidade-geolocalizacao-exportacao-sistema-aceite/', '06bcffdbae5738edd873eb1d7d2509a4d0553c49206c4b548be13a6be342f6a9', ['torno-eudr-mapa-talhoes.svg', 'torno-eudr-coordenada-invertida.svg', 'torno-eudr-lote-misto.svg']],
  ['torno-artigo-pt-20261223-campanha-recall', '/blog/campanha-recall-produto-sistema-aceite/', '561c93ff8f27b6fe5c6199e81e32951e6410d2e51cdc84d2500b242c100ef43b', ['torno-recall-painel-unidades.svg', 'torno-recall-jarras-indice.svg', 'torno-recall-folhas-versao.svg']],
  ['torno-artigo-pt-20261224-otif-entregas', '/blog/otif-calculo-entregas-prazo-completas-sistema-aceite/', '33ab3498d7039d14d6de65d1a7eb642b0b8cc8b9ea5852cdcfc27ad456cd4e2a', ['torno-otif-circulos-formulas.svg', 'torno-otif-relogios-chegada.svg', 'torno-otif-cascata-conciliacao.svg']],
  ['torno-artigo-pt-20261204-demurrage-detention', '/blog/demurrage-detention-conteiner-sistema-aceite/', '38d1cb7f0fb60f70829f0a392827ddb6bb310ae678e1d7124214910265ccc9c4', ['torno-demurrage-calendario-contagem.svg', 'torno-demurrage-dia-um-regras.svg', 'torno-demurrage-fatura-conferida.svg']],
  ['torno-artigo-pt-20261224-cbam-dados-emissoes', '/blog/cbam-exportacao-dados-emissoes-incorporadas-sistema-aceite/', 'e1dc858bf56713b15c232e6074f8cad24f2c1d1a1b541ac295223eaef8a8b08e', ['torno-cbam-fluxo-massa-precursor.svg', 'torno-cbam-linha-prazos.svg', 'torno-cbam-pilha-parcelas.svg']],
  ['torno-artigo-pt-20261225-passagem-turno', '/blog/passagem-de-turno-industria-registro-sistema-aceite/', 'a60e2920b1fcfad26a4a95e2a9c271274ebc2dafd007123bf38f854a2ce2ac47', ['torno-turno-livro-aberto.svg', 'torno-turno-planta-pendencias.svg', 'torno-turno-quadro-chaves.svg']],
  ['torno-artigo-pt-20261225-cadeia-fria-temperatura', '/blog/cadeia-fria-controle-temperatura-transporte-sistema-aceite/', 'd5380b953d536e45fee1da4c86bfd3256eaa1aa6edf13f4693ca234b8ac9707b', ['torno-cadeia-fria-bau-corte.svg', 'torno-cadeia-fria-ficha-decisao.svg', 'torno-cadeia-fria-fita-registrador.svg']],
  ['torno-artigo-pt-20261225-edi-automotivo', '/blog/edi-automotivo-programacao-entregas-sistema-aceite/', 'e97082a327af766d19fc572209d2a48dd5a48a315fd63390a5e4c7227dd0ae8a', ['torno-edi-mesmo-embarque-tres-documentos.svg', 'torno-edi-quatro-estados.svg', 'torno-edi-regua-acumulado.svg']],
  ['torno-artigo-pt-20261228-split-payment-erp', '/blog/split-payment-erp-contas-a-receber-conciliacao-sistema-aceite/', 'db38ccd196a2c5227095ae751a0520e757c38da50377c3a28ff4cd165d12984e', ['torno-split-extrato-parcela.svg', 'torno-split-quem-informa.svg', 'torno-split-vida-titulo.svg']],
  ['torno-artigo-pt-20261228-transparencia-salarial', '/blog/relatorio-transparencia-salarial-dados-folha-sistema-aceite/', 'f18ceb1f6ac64f8992eff9010472d9e5fec62d26a2094978a56004633a914b01', ['torno-transparencia-janela-ciclos.svg', 'torno-transparencia-mediana-media.svg', 'torno-transparencia-tres-erros.svg']],
  ['torno-artigo-pt-20261228-credito-presumido-estoque-cbs', '/blog/credito-presumido-cbs-estoque-inventario-2027-sistema-aceite/', 'b248a37a6f67f99973ef51ad707a7672d6e56d9a49e26bb12ba4fea26f5d3f9e', ['torno-estoque-cbs-cartela.svg', 'torno-estoque-cbs-peneira.svg', 'torno-estoque-cbs-vista-explodida.svg']],
  ['torno-artigo-pt-20261229-sobressalentes-manutencao', '/blog/pecas-sobressalentes-manutencao-estoque-critico-sistema-aceite/', 'f510ae6441507f79d7f4ff135b353c397d03d5265eeda062b47cfd95ffeecf55', ['torno-sobressalentes-eletrocardiograma.svg', 'torno-sobressalentes-gaveta.svg', 'torno-sobressalentes-rotatoria.svg']],
  ['torno-artigo-pt-20261229-moldes-matrizes', '/blog/controle-moldes-matrizes-ciclos-manutencao-sistema-aceite/', '03a7ec5a4e348ee6823e0574d6b38efd55473817e2b9e98f12cdfcae2bc26347', ['torno-moldes-hodometros.svg', 'torno-moldes-placa-cavidades.svg', 'torno-moldes-plaqueta-correntes.svg']],
  ['torno-artigo-pt-20261229-bloqueio-etiquetagem-loto', '/blog/bloqueio-etiquetagem-loto-procedimentos-sistema-aceite/', 'c6b5d9bb0aa73ded89db3e25fa1e57ce65e4a851e417a4e516e2c5372bdbee2e', ['torno-loto-caixa-quatro-momentos.svg', 'torno-loto-etiqueta-campos.svg', 'torno-loto-suspensao-teste.svg']],
];
const expectedById = new Map(expected.map(([id, path, contentHash, assets]) => [id, { id, path, contentHash, assets }]));
const expectedUrls = new Set([...baselinePaths, ...blogIndices, ...expected.map(([, path]) => path)].map((path) => origin + path).filter((url) => !externalCanonical.has(url)));
const checks = [];

checks.push([`manifesto inclui exatamente ${expected.length} artigos autorizados e suas aprovações`, async () => {
  assert(manifest.entries.length === expected.length, `esperados ${expected.length} artigos; encontrados ${manifest.entries.length}`);
  for (const entry of manifest.entries) {
    const wanted = expectedById.get(entry.id);
    assert(wanted, `artigo fora da lista publicada: ${entry.id}`);
    assert(entry.path === wanted.path && entry.locale === 'pt-BR' && entry.contentHash === wanted.contentHash, `identidade/hash diverge: ${entry.id}`);
    assert(manifest.sourceHashes[entry.file] === entry.hash, `hash do arquivo fonte diverge: ${entry.id}`);
  }
}]);

checks.push([`sitemap contém ${expectedUrls.size} URLs únicas, incluindo ${expected.length - externalCanonical.size} artigos PT`, async () => {
  const index = await readFile(join(dist, 'sitemap-index.xml'), 'utf8');
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  const entries = (await Promise.all(maps.map(async (path) => sitemapUrls(await readFile(join(dist, path.slice(1)), 'utf8'))))).flat();
  const urls = entries.map((entry) => entry.url);
  assert(urls.length === expectedUrls.size && new Set(urls).size === urls.length, `sitemap tem ${urls.length} URLs, esperado ${expectedUrls.size} únicas`);
  for (const url of expectedUrls) assert(urls.includes(url), `URL ausente: ${url}`);
  for (const url of urls) assert(expectedUrls.has(url), `URL inesperada: ${url}`);
  for (const entry of entries) assert(attr(links((await page(dist, new URL(entry.url).pathname)).doc, 'canonical')[0], 'href') === entry.url, `canonical diverge do sitemap: ${entry.url}`);
}]);

checks.push(['índice PT lista todos os artigos aprovados e índice EN permanece vazio', async () => {
  const pt = (await page(dist, '/blog/')).doc;
  for (const [, path] of expected) assert(tags(pt, 'a').some((node) => attr(node, 'href') === path), `índice PT sem ${path}`);
  const en = (await page(dist, '/en/blog/')).doc;
  assert(text(en).includes('No articles are available in English yet.'), 'microcopy do índice EN vazio ausente');
  for (const [, path] of expected) assert(!tags(en, 'a').some((node) => attr(node, 'href') === path), `artigo PT vazou no índice EN: ${path}`);
}]);

for (const [id, path, contentHash, assetNames] of expected) {
  checks.push([`artigo ${path}: canonical, indexabilidade, schema e figuras`, async () => {
    const { html, doc } = await page(dist, path);
    const entry = manifest.entries.find((item) => item.id === id);
    assert(entry?.contentHash === contentHash, 'content hash fora da aprovação');
    assert(attr(links(doc, 'canonical')[0], 'href') === (externalCanonical.get(origin + path) ?? origin + path), 'canonical diverge (self ou Monjo)');
    assert(!metas(doc, 'name', 'robots').some((node) => /noindex/i.test(attr(node, 'content') ?? '')), 'artigo marcado noindex');
    assert(tags(doc, 'h1').length === 1, 'deve existir um H1');
    assert((attr(metas(doc, 'name', 'description')[0], 'content') ?? '').length > 30, 'description ausente/curta');
    assert(!html.includes('[Marca]') && !html.includes('href="#agendar"'), 'preview local sem marca/CTA configurados');
    assert(schemaTypes(schemas(doc)).includes('BlogPosting'), 'BlogPosting ausente');
    const posting = schemas(doc).find((item) => item['@type'] === 'BlogPosting');
    assert(posting && posting.author?.name === 'Henrique Pett' && posting.author?.url === origin + '/autores/henrique-pett/' && !Object.hasOwn(posting, 'datePublished') && !Object.hasOwn(posting, 'dateModified'), 'autoria confirmada ausente ou data não comprovada no schema');
    assert(!/Publicado em|Atualizado em/.test(text(doc)), 'byline/data não comprovada visível');
    assert(tags(doc, 'figure').length === assetNames.length, `esperadas ${assetNames.length} figuras`);
    const imagePaths = tags(doc, 'img').map((node) => attr(node, 'src'));
    assert(imagePaths.length === assetNames.length, `esperadas ${assetNames.length} assets de artigo`);
    assert(JSON.stringify(imagePaths.map((src) => src?.match(/([^/]+\.svg)$/)?.[1].split('.')[0]).sort()) === JSON.stringify([...assetNames].map((name) => name.replace(/\.svg$/, '')).sort()), 'assets runtime não correspondem aos SVGs aprovados');
    for (const src of imagePaths) {
      assert(src?.startsWith('/_astro/') && src.endsWith('.svg'), `asset fora do runtime aprovado: ${src}`);
      const filename = src.split('/').at(-1);
      const output = await readFile(join(dist, '_astro', filename));
      const basename = filename.match(/^(.+?)\.[^.]+\.svg$/)?.[1];
      const source = await readFile(join(root, 'src/content/blog', `${basename}.svg`));
      assert(createHash('sha256').update(output).digest('hex') === createHash('sha256').update(source).digest('hex'), `bytes do SVG mudaram: ${basename}`);
    }
    for (const figure of tags(doc, 'figure')) {
      assert(tags(figure, 'img').length === 1 && (attr(tags(figure, 'img')[0], 'alt') ?? '').trim().length > 20, 'figura sem imagem/alt descritivo');
      assert(tags(figure, 'figcaption').length === 1, 'figura sem legenda semântica');
    }
    assert(!html.includes('/private/tmp/') && !html.includes('QA-PRIVATE-'), 'caminho ou fixture privada vazou');
  }]);
}

checks.push(['pauta de custo de construção em HOLD não gera URL pública', async () => {
  for (const path of ['/blog/custo-mvp-web-escopo-orcamento/', '/blog/quanto-custa-sistema-sob-medida/', '/blog/prototipo-para-producao/']) {
    let exists = true;
    try { await readFile(join(dist, path.slice(1), 'index.html')); } catch (error) { if (error.code === 'ENOENT') exists = false; else throw error; }
    assert(!exists, `rota não aprovada gerada: ${path}`);
  }
}]);

await runChecks(checks);

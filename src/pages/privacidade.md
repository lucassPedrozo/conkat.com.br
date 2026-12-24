---
layout: ../layouts/Legal.astro
title: "Política de Privacidade"
description: "Quais dados o Conkat trata, para quê e como exercer seus direitos."
noindex: true
---
# Política de Privacidade do Conkat

*Versão em revisão — vigência a partir de [DATA DE PUBLICAÇÃO]*

O Conkat é um aplicativo que ajuda pessoas a encontrar prestadores de serviço no Norte de Santa Catarina e no Vale do Itapocu. Esta política explica quais dados tratamos, para quê, com quem compartilhamos e como você exerce seus direitos, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018, LGPD).

**Controlador** (quem responde pelos seus dados): [NOME COMPLETO], pessoa física, desenvolvedor autônomo em Joinville/SC.
**Contato sobre privacidade:** contato@conkat.app. Por ser um agente de tratamento de pequeno porte, o Conkat não tem um encarregado (DPO) indicado, como permite a Resolução CD/ANPD nº 2/2022. Este e-mail é o canal para falar sobre seus dados.

## 1. Quem usa o Conkat

- **Visitantes** procuram serviços, salvam favoritos, avaliam e chamam o prestador pelo WhatsApp. **Não precisam de conta.**
- **Prestadores** criam conta, publicam anúncios e acompanham métricas.

## 2. Dados que tratamos

### Visitantes (sem conta)

| Dado | Para quê | Onde fica |
|---|---|---|
| Identificador de instalação (gerado pelo app) | Impedir avaliação repetida e contar exibições de anúncios | Só o **hash** (código irreversível) no servidor; o original fica no aparelho |
| Nota (1 a 5) dada a um anúncio e, para nota **abaixo de 3**, o **motivo** (texto livre, de 5 a 500 caracteres, obrigatório) | Mostrar a nota média e permitir que a equipe analise avaliações abusivas | Servidor, ligados ao hash da instalação e não a você. O motivo só a equipe vê, nunca o público, e fica enquanto o anúncio existir. Não escreva dados pessoais nele |
| Denúncia de anúncio (motivo e texto opcional) | Moderação | Servidor, ligada ao hash da instalação |
| Cidade escolhida, favoritos, buscas e anúncios vistos | Seu uso do app | **Só no seu aparelho** |
| Localização aproximada | Sugerir sua cidade | Só se você permitir. O Conkat **não recebe** suas coordenadas. Para descobrir a cidade, o sistema do celular consulta o serviço de localização da Apple (iPhone) ou do Google (Android), que recebe a posição |
| Eventos de uso (exibição do anúncio na lista, abertura do anúncio e toque em WhatsApp ou telefone) | Métricas para o prestador | Servidor, ligados ao hash da instalação, por 90 dias; depois só os totais por dia |

### Prestadores (com conta)

| Dado | Para quê | Base legal (LGPD) |
|---|---|---|
| Nome, e-mail, telefone | Criar e operar a conta, avisos do serviço | Execução de contrato (art. 7º, V) |
| CPF ou CNPJ | Verificar quem anuncia, evitar fraude e uso repetido de benefício | Legítimo interesse e prevenção a fraudes (art. 7º, IX e art. 11, II, g, quando aplicável) |
| Foto de perfil e bio (opcionais) | Apresentar você na sua página pública de prestador | Execução de contrato |
| Senha | Entrar na conta | Execução de contrato. Guardada apenas como hash |
| Login com Google, Apple ou GitHub | Entrar sem senha | Execução de contrato. Recebemos o identificador e o e-mail confirmado do provedor |
| Anúncios: título, descrição, bairro, preço, fotos, contatos (WhatsApp e, se você quiser, telefone, e-mail, Instagram e site) | Publicar o serviço, que é **público** | Execução de contrato |
| Pedidos, crédito de uso (saldo) e extrato | Registro financeiro e contábil | Execução de contrato e obrigação legal (art. 7º, II) |
| Aceite de termos e política (data e versão) | Comprovar o aceite | Legítimo interesse e exercício regular de direitos |
| Endereço IP e navegador das sessões | Segurança da conta | Legítimo interesse |

**O que os anúncios mostram ao público:** título, descrição, bairro, cidade, preço, fotos, nome de exibição, foto de perfil, bio, contatos que você cadastrar, nota média e o selo de verificado. Quem recebe o link de um anúncio também o vê em conkat.app, sem os contatos. CPF/CNPJ, e-mail de login e telefone da conta **nunca** são exibidos.

## 3. Pagamentos

A compra de publicação e de impulso é feita pela **App Store** ou pelo **Google Play**. O Conkat **não recebe** número de cartão nem dados bancários. Recebemos apenas a confirmação da compra (identificador da transação e do produto).

## 4. Com quem compartilhamos (operadores)

Usamos prestadores para operar o serviço. Eles tratam os dados só para isso:

| Operador | Função |
|---|---|
| Render | Hospedagem da API |
| TiDB Cloud (PingCAP) | Banco de dados |
| Cloudflare | Armazenamento das fotos (R2), rede e proteção, e acesso restrito ao painel da equipe |
| Resend | Envio de e-mails (códigos de confirmação, redefinição de senha e avisos sobre sua conta e seus anúncios) |
| Google, Apple, GitHub | Login social, se você escolher |
| Apple e Google (lojas) | Compras e distribuição do app |
| Apple (iPhone) e Google (Android), serviço de localização | Descobrir a cidade a partir da posição do aparelho, se você usar "usar minha localização" |

Alguns operadores ficam fora do Brasil; a transferência segue o art. 33 da LGPD. Não vendemos dados.

## 5. Por quanto tempo guardamos

- **Conta e anúncios:** até você excluir a conta.
- **Eventos brutos de uso:** 90 dias; depois, só os totais por dia, sem identificador.
- **Avaliações (com o motivo, se houver) e denúncias:** enquanto o anúncio existir. Elas são ligadas ao hash da instalação, e não à conta de quem anuncia, então a exclusão da conta não as apaga.
- **Sessões:** até 30 dias sem uso; tokens vencidos são apagados todo dia.
- **Códigos de confirmação:** 1 a 24 horas.
- **Pedidos e extrato:** mantidos como registro contábil, **sem seus dados pessoais**, após a exclusão da conta.

## 6. Seus direitos

Você pode pedir: confirmação do tratamento, acesso, correção, anonimização ou eliminação, portabilidade, informação sobre compartilhamento e revogação de consentimento (art. 18).

- **Corrigir seus dados:** na tela *Conta > Meus dados*.
- **Excluir a conta:** no app, em *Conta > Excluir minha conta*, ou pela página https://conkat.app/excluir-conta. A exclusão apaga o nome, e-mail, telefone, documento, foto de perfil e bio, apaga as fotos, os contatos e o texto dos seus anúncios, tira os anúncios do ar e encerra suas sessões. O crédito de uso que sobrar é perdido. Para evitar que o benefício de primeiro anúncio gratuito seja usado de novo, guardamos um **código irreversível (hash)** do documento, que não permite identificar você.
- **Outros pedidos:** contato@conkat.app. Respondemos em até 15 dias.

## 7. Segurança

Conexões protegidas por HTTPS; senhas guardadas com hash; sessões renováveis e revogáveis; acesso administrativo restrito e registrado em auditoria; fotos servidas por rede de entrega. Nenhum sistema é 100% seguro; em caso de incidente relevante, avisaremos você e a ANPD conforme a lei.

## 8. Crianças e adolescentes

O Conkat não é destinado a menores de 18 anos e não coleta dados de crianças de propósito.

## 9. Mudanças

Podemos atualizar esta política. Mudanças relevantes serão avisadas no app. A versão em vigor fica registrada no seu aceite.

## 10. Contato e reclamações

contato@conkat.app · Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).

# 🎹 SignalRGB Redragon Ashe K626 Plugin

<p align="center">
  <a href="https://github.com/lucas-h-rosa/signalrgb-redragon-k626-plugin">
    <img src="https://img.shields.io/badge/GitHub-signalrgb--redragon--k626--plugin-181717?style=for-the-badge&logo=github">
  </a>
  <a href="https://www.linkedin.com/in/lucas-hochmann-rosa">
    <img src="https://img.shields.io/badge/LinkedIn-Lucas_Hochmann_Rosa-0A66C2?style=for-the-badge&logo=linkedin">
  </a>
  <a href="https://signalrgb.com/">
    <img src="https://img.shields.io/badge/SignalRGB-Plugin-ff6b00?style=for-the-badge">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/Licença-MIT-2ea44f?style=for-the-badge">
  </a>
</p>

<p align="center">🇧🇷 Português · <a href="README.en.md">🇺🇸 English</a></p>

> Plugin para o SignalRGB reconhecer e controlar o teclado **Redragon Ashe RGB K626-KB-B PT-BROWN ABNT2**, com mapeamento físico de LEDs feito manualmente para o layout brasileiro. Projeto aberto a melhorias da comunidade, distribuído sob licença MIT com atribuição ao autor.

---

## 📌 Visão Geral

O **signalrgb-redragon-k626-plugin** é um plugin de dispositivo para o [SignalRGB](https://signalrgb.com/) que identifica o teclado pelo VID/PID, valida o endpoint HID correto e envia os pacotes de cor no protocolo compatível com Sinowealth usado por este modelo - usando um mapa fixo de 79 LEDs mapeados fisicamente, tecla por tecla, no layout ABNT2.

---

## ✨ Funcionalidades

- Identificação do dispositivo por VID/PID (`0x258A` / `0x0049`).
- Validação do endpoint HID pela interface `1`.
- Mapeamento físico ABNT2 com 79 LEDs controláveis.
- Layout visual de 18 x 5 pontos no canvas do SignalRGB.
- Modo **Canvas** para usar o efeito ativo do SignalRGB.
- Modo **Forced** para aplicar uma cor fixa ao teclado.
- Cor configurável para desligamento/suspensão do sistema.
- Ignora funções secundárias de Fn (PrtSc, ScrLk, Pause) por não terem LEDs dedicados neste mapeamento.

---

## 🧭 Sumário

- [Arquitetura](#-arquitetura)
- [Tecnologias](#-tecnologias)
- [Regras de construção do projeto](#-regras-de-construção-do-projeto)
- [Requisitos](#-requisitos)
- [Instalação](#-instalação)
- [Uso](#-uso)
- [Detalhes do Dispositivo](#-detalhes-do-dispositivo)
- [Imagem do Dispositivo](#-imagem-do-dispositivo)
- [Validação Local](#-validação-local)
- [Limitações conhecidas](#-limitações-conhecidas)
- [Boas práticas do repositório](#-boas-práticas-do-repositório)
- [Avisos](#-avisos)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 🏗️ Arquitetura

```text
signalrgb-redragon-k626-plugin/
├── Redragon_Ashe_K626.js       # Plugin SignalRGB do Redragon Ashe K626 ABNT2 (arquivo unico)
├── assets/
│   └── Redragon-Ashe-K626.png  # Imagem do teclado para documentação/repositório
├── README.md                    # Este arquivo (português)
├── README.en.md                 # Documentação em inglês
└── LICENSE                      # Licença MIT
```

O SignalRGB carrega um plugin de dispositivo como um único arquivo `.js` lido direto da pasta de plugins - por isso `Redragon_Ashe_K626.js` concentra identificação do dispositivo, parâmetros configuráveis, mapeamento de LEDs e envio dos pacotes RGB num arquivo só, em vez de dividido em módulos.

---

## 🧰 Tecnologias

- JavaScript (ES Modules)
- SignalRGB Plugin API
- HID report via `device.send_report`
- Protocolo base Sinowealth
- Redragon Ashe RGB K626-KB-B PT-BROWN ABNT2

---

## 📐 Regras de construção do projeto

- Identificadores, textos de UI (labels/descriptions dos parâmetros) e nomes de função ficam em inglês, seguindo a API do SignalRGB.
- Comentários no código ficam em português, reservados para decisões não óbvias - o "porquê", não o "o quê" (ex.: por que o payload é preenchido com preto antes de escrever os LEDs, de onde vêm os índices físicos do mapeamento).
- O plugin é um arquivo único por exigência do SignalRGB - não é dividido em módulos.
- Nenhuma credencial ou dado sensível é versionado.

---

## ⚙️ Requisitos

- Windows com [SignalRGB](https://signalrgb.com/) instalado.
- Teclado **Redragon Ashe RGB K626-KB-B PT-BROWN ABNT2**.
- Acesso à pasta local de plugins do SignalRGB.

> Este plugin foi desenvolvido e mapeado especificamente para o K626 ABNT2. Outros modelos, revisões ou layouts podem exigir alteração do VID/PID, endpoint, índices físicos dos LEDs ou layout visual.

---

## 🔧 Instalação

Copie o arquivo do plugin:

```txt
Redragon_Ashe_K626.js
```

para a pasta local de plugins do SignalRGB:

```txt
C:\Users\SEU_USUARIO\Documents\WhirlwindFX\Plugins
```

Depois feche o SignalRGB completamente pela bandeja do Windows e abra novamente.

---

## ▶️ Uso

No SignalRGB, selecione o dispositivo reconhecido como **Redragon Ashe K626 ABNT2** e configure os parâmetros disponíveis:

| Parâmetro | Descrição |
| --------- | --------- |
| `Lighting Mode` | Alterna entre o efeito do canvas do SignalRGB e uma cor fixa |
| `Forced Color` | Cor aplicada quando o modo `Forced` está ativo |
| `Shutdown Color` | Cor enviada ao teclado durante desligamento ou suspensão |

---

## 🧩 Detalhes do Dispositivo

| Campo | Valor |
| ----- | ----- |
| Modelo | Redragon Ashe RGB K626-KB-B PT-BROWN |
| Layout físico | ABNT2 |
| LEDs mapeados | 79 |
| VID | `0x258A` |
| PID | `0x0049` |
| Interface validada | `1` |
| Protocolo base | Sinowealth |
| Tamanho no canvas | `18 x 5` |

---

## 🖼️ Imagem do Dispositivo

O repositório mantém a imagem do teclado em `assets/Redragon-Ashe-K626.png` para documentação e organização visual do projeto. O plugin usa diretamente a URL GitHub Raw para que o SignalRGB receba o PNG com a transparência e a formatação esperadas:

```js
const DEVICE_IMAGE_URL = "https://raw.githubusercontent.com/lucas-hochmann-rosa/signalrgb-redragon-k626-plugin/main/assets/Redragon-Ashe-K626.png";
```

---

## 🧪 Validação Local

Após instalar o arquivo, reinicie o SignalRGB e confirme:

- O teclado aparece como **Redragon Ashe K626 ABNT2**.
- O modo **Canvas** acompanha o efeito ativo do SignalRGB.
- O modo **Forced** aplica a cor escolhida em todas as teclas mapeadas.
- A tecla Enter ABNT2 aparece visualmente em duas linhas, mas usa apenas um LED físico.
- As teclas sem LED dedicado não aparecem como LEDs independentes.

---

## 🚧 Limitações conhecidas

- Mapeamento físico validado apenas para o **Redragon Ashe RGB K626-KB-B PT-BROWN ABNT2** - outras variantes/layouts do K626 podem ter LEDs em posições diferentes.
- Sem documentação oficial do protocolo Sinowealth: o cabeçalho do relatório HID e os índices de LED foram descobertos por observação/engenharia reversa do tráfego USB, não por especificação pública.
- Funciona apenas com o SignalRGB rodando no Windows.

---

## 🔐 Boas Práticas do Repositório

- Manter `README.md`, `README.en.md` e `LICENSE` sempre atualizados.
- Não publicar arquivos com credenciais, tokens ou dados sensíveis.
- Usar branches e pull requests para alterações relevantes.
- Habilitar Dependabot alerts, secret scanning, proteção de push e code scanning no GitHub quando o repositório estiver publicado.
- Usar Git LFS caso imagens ou assets grandes passem a fazer parte do histórico do projeto.

---

## ⚠️ Avisos

Este é um plugin independente da comunidade, desenvolvido por engenharia reversa do protocolo HID do teclado. Não é afiliado, endossado ou certificado pela Redragon nem pela WhirlwindFX/SignalRGB. As marcas SignalRGB e Redragon pertencem aos seus respectivos proprietários. Use por sua conta e risco.

---

## 👨‍💻 Autor

**Lucas Hochmann Rosa**

- Repositório: <https://github.com/lucas-h-rosa/signalrgb-redragon-k626-plugin>
- GitHub: <https://github.com/lucas-h-rosa>
- LinkedIn: <https://www.linkedin.com/in/lucas-hochmann-rosa>

---

## 📄 Licença

Licenciado sob MIT. Sinta-se livre para usar, modificar e distribuir, mantendo o aviso de copyright e atribuindo crédito a **Lucas Hochmann Rosa**.

---

/*
 * SignalRGB Plugin for Redragon Ashe K626 ABNT2
 *
 * Author: Lucas Hochmann Rosa
 * GitHub: https://github.com/lucas-h-rosa
 * Repository: https://github.com/lucas-h-rosa/signalrgb-redragon-k626-plugin
 *
 * Developed, cleaned and mapped for the Redragon Ashe K626-KB-B ABNT2 layout.
 * Physical 79-key LED mapping by Lucas Hochmann Rosa.
 *
 * Technical note:
 * This keyboard communicates through a Sinowealth-compatible HID protocol.
 *
 * Device:
 *   Redragon Ashe RGB K626-KB-B PT-BROWN
 *   VID: 0x258A
 *   PID: 0x0049
 *
 * License: MIT
 */

// Arquivo unico de proposito - e assim que um plugin do SignalRGB e
// carregado (o app le um .js por dispositivo direto da pasta de plugins),
// entao toda a logica fica aqui mesmo, sem separar em modulos.
import DeviceDiscovery from "@SignalRGB/DeviceDiscovery";

const AUTHOR = "Lucas Hochmann Rosa";
const AUTHOR_GITHUB_URL = "https://github.com/lucas-h-rosa";
const DOCUMENTATION_URL = "https://github.com/lucas-h-rosa/signalrgb-redragon-k626-plugin";

const DEVICE_NAME = "Redragon Ashe K626 ABNT2";
// URL "raw" do GitHub: o SignalRGB busca a imagem direto por HTTP, entao
// precisa apontar pro conteudo bruto do PNG (nao para a pagina do repositorio).
const DEVICE_IMAGE_URL = "https://raw.githubusercontent.com/lucas-hochmann-rosa/signalrgb-redragon-k626-plugin/main/assets/Redragon-Ashe-K626.png";

const VENDOR_ID = 0x258a;
const PRODUCT_ID = 0x0049;
const MODEL_ID = 626;
const LAYOUT_NAME = "K626 Ashe ABNT2 79";

// Formato do relatorio HID que este teclado espera: 4 bytes de cabecalho
// fixo + um payload de cor por LED (RGB_DATA_LENGTH bytes). O tamanho total
// (382) e o cabecalho (0x08 0x0a 0x7a 0x01) foram descobertos observando o
// trafego USB do software original do teclado - nao ha documentacao publica
// do protocolo Sinowealth usado aqui.
const REPORT_LENGTH = 382;
const REPORT_HEADER = [0x08, 0x0a, 0x7a, 0x01];
const RGB_DATA_LENGTH = REPORT_LENGTH - REPORT_HEADER.length;

// Funcoes exigidas pela API de plugin do SignalRGB - o app chama cada uma
// delas para descobrir/identificar o dispositivo antes de instanciar o
// plugin de verdade (a classe RedragonAsheK626Protocol abaixo).
export function Name() { return DEVICE_NAME; }
export function VendorId() { return VENDOR_ID; }
export function ProductId() { return [PRODUCT_ID]; }
export function Publisher() { return AUTHOR; }
export function Documentation() { return DOCUMENTATION_URL; }
export function Size() { return [18, 5]; }
export function DeviceType() { return "keyboard"; }
// Interface 1 e o endpoint HID de LED deste teclado - outros endpoints
// (teclado "normal", boot protocol etc.) nao aceitam os relatorios de cor.
export function Validate(endpoint) { return endpoint.interface === 1; }
export function ImageUrl() { return DEVICE_IMAGE_URL; }

/* global
shutdownColor:readonly
LightingMode:readonly
forcedColor:readonly
*/

// Parametros exibidos na tela de configuracao do dispositivo dentro do
// SignalRGB. Os nomes das globais acima (shutdownColor/LightingMode/
// forcedColor) precisam bater exatamente com a "property" de cada item -
// e o proprio SignalRGB que injeta essas variaveis em tempo de execucao.
export function ControllableParameters() {
	return [
		{
			property: "shutdownColor",
			group: "lighting",
			label: "Shutdown Color",
			description: "Color applied to the device when the system or SignalRGB is shutting down.",
			min: "0",
			max: "360",
			type: "color",
			default: "#000000"
		},
		{
			property: "LightingMode",
			group: "lighting",
			label: "Lighting Mode",
			description: "Canvas uses the active SignalRGB effect. Forced overrides it with a fixed color.",
			type: "combobox",
			values: ["Canvas", "Forced"],
			default: "Canvas"
		},
		{
			property: "forcedColor",
			group: "lighting",
			label: "Forced Color",
			description: "Color used when Forced Lighting Mode is enabled.",
			min: "0",
			max: "360",
			type: "color",
			default: "#009bde"
		},
	];
}

// Ciclo de vida chamado pelo SignalRGB: Initialize uma vez ao detectar o
// dispositivo, Render a cada frame (aplica as cores atuais do canvas) e
// Shutdown quando o sistema/app esta encerrando ou suspendendo.
export function Initialize() {
	K626.Initialize();
}

export function Render() {
	K626.sendColors();
}

export function Shutdown(SystemSuspending) {
	const color = SystemSuspending ? "#000000" : shutdownColor;
	K626.sendColors(color);
}

class RedragonAsheK626Protocol {
	constructor() {
		this.Config = {
			DeviceProductID: 0x0000,
			DeviceName: DEVICE_NAME,
			ModelID: MODEL_ID,
			LedNames: [],
			LedPositions: [],
			Leds: [],
		};
	}

	Initialize() {
		this.Config.DeviceProductID = device.productId();

		const deviceProperties = K626DeviceLibrary.LEDLibrary[MODEL_ID];

		// Guarda defensiva: so existe uma entrada (626) na biblioteca hoje,
		// mas isso evita um erro sem contexto se o plugin um dia for
		// reaproveitado para outro MODEL_ID sem a entrada correspondente.
		if (!deviceProperties) {
			device.notify("Unknown device", "Redragon Ashe K626 model was not found in this plugin.", 1);
			console.log("Model not found in library: " + MODEL_ID);

			// Registra como dispositivo virtual "nao suportado" em vez de
			// simplesmente falhar - assim o SignalRGB ainda lista o
			// teclado (desabilitado) em vez de nao mostrar nada.
			DeviceDiscovery.foundVirtualDevice({
				type: "keyboard",
				name: DEVICE_NAME,
				supported: false,
				vendorId: VENDOR_ID
			});

			return;
		}

		const layout = K626DeviceLibrary.LEDLayout[deviceProperties.layout];

		if (!layout) {
			device.notify("Unknown layout", "Redragon Ashe K626 ABNT2 layout was not found in this plugin.", 1);
			console.log("Layout not found: " + deviceProperties.layout);
			return;
		}

		this.Config.ModelID = MODEL_ID;
		this.Config.DeviceName = deviceProperties.name;
		this.Config.LedNames = layout.vLedNames;
		this.Config.LedPositions = layout.vLedPositions;
		this.Config.Leds = layout.vLeds;

		device.log("Device model found: " + this.Config.DeviceName);
		device.log("Plugin author: " + AUTHOR + " - " + AUTHOR_GITHUB_URL);
		device.log("Plugin documentation: " + DOCUMENTATION_URL);

		device.setName(this.Config.DeviceName);
		device.setSize(layout.size);
		device.setControllableLeds(this.Config.LedNames, this.Config.LedPositions);
		device.setImageFromUrl(deviceProperties.image);
	}

	// overrideColor e usado pelo Shutdown() para forcar uma cor especifica
	// (ex.: preto ao suspender) sem depender do modo de iluminacao atual.
	sendColors(overrideColor) {
		if (!this.Config.ModelID) {
			return;
		}

		const rgbData = [];

		// Preenche o payload inteiro com preto antes de escrever os LEDs
		// mapeados. Sem isso, indices nunca escritos ficam com "undefined"
		// (ou o valor da rodada anterior), o que faz algumas teclas
		// ficarem presas em vermelho/outra cor antiga.
		for (let i = 0; i < RGB_DATA_LENGTH; i++) {
			rgbData[i] = 0;
		}

		for (let i = 0; i < this.Config.Leds.length; i++) {
			const x = this.Config.LedPositions[i][0];
			const y = this.Config.LedPositions[i][1];
			const ledIndex = this.Config.Leds[i];

			let color;

			// Prioridade da cor: overrideColor (Shutdown) > modo Forced
			// (cor fixa escolhida no SignalRGB) > cor do canvas (efeito
			// ativo, lida por posicao x/y).
			if (overrideColor) {
				color = hexToRgb(overrideColor);
			} else if (LightingMode === "Forced") {
				color = hexToRgb(forcedColor);
			} else {
				color = device.color(x, y);
			}

			// Cada LED ocupa 3 bytes consecutivos (R, G, B) no payload,
			// entao o offset e sempre o indice fisico do LED vezes 3.
			const rgbOffset = ledIndex * 3;

			if (rgbOffset + 2 >= RGB_DATA_LENGTH) {
				console.log("Skipping LED index outside report payload: " + ledIndex);
				continue;
			}

			rgbData[rgbOffset] = color[0];
			rgbData[rgbOffset + 1] = color[1];
			rgbData[rgbOffset + 2] = color[2];
		}

		this.writeRGBPackage(rgbData);
	}

	writeRGBPackage(rgbData) {
		const packet = REPORT_HEADER.concat(rgbData);

		device.send_report(packet, REPORT_LENGTH);
		// Pequena pausa entre relatorios - enviar sem intervalo nenhum pode
		// sobrecarregar o firmware do teclado e fazer ele ignorar frames.
		device.pause(1);
	}
}

class DeviceLibrary {
	constructor() {
		// Biblioteca por modelo: hoje so tem o 626 (Ashe K626), mas o
		// formato existe para permitir adicionar outros modelos/variantes
		// no mesmo arquivo sem mudar RedragonAsheK626Protocol.
		this.LEDLibrary = {
			626: {
				name: DEVICE_NAME,
				image: DEVICE_IMAGE_URL,
				layout: LAYOUT_NAME
			}
		};

		this.LEDLayout = {
			"K626 Ashe ABNT2 79": {
				// Mapa fisico dos 79 LEDs do layout ABNT2, feito manualmente
				// por Lucas Hochmann Rosa.
				// 79 entradas: 17 + 17 + 16 + 17 + 12 (uma linha por fileira
				// fisica do teclado). O Enter ABNT2 e um unico LED
				// compartilhado visualmente entre as linhas 2 e 3 (o
				// SignalRGB desenha ele "alto" ocupando duas linhas no
				// canvas, mas so existe um LED fisico ali).
				vLedNames: [
					"Esc", "1 !", "2 @", "3 #", "4 $", "5 %", "6 ¨", "7 &", "8 *", "9 (", "0 )", "-_", "=+", "Backspace", "NumLock", "Num +", "Num -",
					"Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "´ `", "[ {", "Enter", "Num 7", "Num 8", "Num 9",
					"CapsLock", "A", "S", "D", "F", "G", "H", "J", "K", "L", "Ç", "~ ^", "] }", "Num 4", "Num 5", "Num 6",
					"Left Shift", "\\ |", "Z", "X", "C", "V", "B", "N", "M", ", <", ". >", "; :", "/ ?", "Up Arrow", "Num 1", "Num 2", "Num 3",
					"Left Ctrl", "Left Win", "Left Alt", "Space", "Right Alt", "Fn", "Right Ctrl", "Left Arrow", "Down Arrow", "Right Arrow", "Num 0", "Num . Del"
				],

				// Indices fisicos dos LEDs no protocolo compativel com
				// Sinowealth - a ordem aqui bate posicionalmente com
				// vLedNames/vLedPositions (o item N de cada array e a
				// mesma tecla). Descobertos testando LED a LED contra o
				// teclado real, nao vem de nenhuma documentacao oficial.
				vLeds: [
					1, 7, 13, 19, 25, 31, 37, 43, 49, 55, 61, 67, 73, 79, 85, 91, 97,
					2, 8, 14, 20, 26, 32, 38, 44, 50, 56, 62, 68, 74, 81, 86, 92, 98,
					3, 9, 15, 21, 27, 33, 39, 45, 51, 57, 63, 69, 75, 87, 93, 99,
					4, 70, 10, 16, 22, 28, 34, 40, 46, 52, 58, 64, 76, 82, 88, 94, 100,
					5, 11, 17, 35, 53, 59, 65, 77, 83, 89, 95, 101
				],

				// Posicoes visuais [x, y] no canvas de 18x5 do SignalRGB -
				// nao precisam ser identicas ao layout fisico do teclado,
				// so precisam existir para o app desenhar cada tecla no
				// lugar certo da grade.
				vLedPositions: [
					[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12, 0], [13, 0], [14, 0], [15, 0], [16, 0],
					[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1],
					[0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [11, 2], [12, 2], [14, 2], [15, 2], [16, 2],
					[0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3], [13, 3], [14, 3], [15, 3], [16, 3],
					[0, 4], [1, 4], [2, 4], [6, 4], [10, 4], [11, 4], [12, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4]
				],

				size: [18, 5],
			}
		};
	}
}

const K626DeviceLibrary = new DeviceLibrary();
const K626 = new RedragonAsheK626Protocol();

// Converte uma cor hexadecimal (#RRGGBB) para um array [r, g, b] de 0-255.
// Entrada invalida devolve preto em vez de lancar erro, ja que isso roda a
// cada frame dentro do Render() - um erro aqui travaria a iluminacao inteira.
function hexToRgb(hex) {
	const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);

	if (!result) {
		return [0, 0, 0];
	}

	return [
		parseInt(result[1], 16),
		parseInt(result[2], 16),
		parseInt(result[3], 16)
	];
}

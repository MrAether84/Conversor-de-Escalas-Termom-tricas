const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Comando para limpar o terminal
const limparTela = "\x1b[2J\x1b[3J\x1b[H";

// Armazena o resultado
let resultado = 0;


// Catálogo de Escalas

const escalas = {
    "1": {
        nome: "Celsius",
        simbolo: "°C",
        descricao: "Proposta por Anders Celsius em 1742, é a escala utilizada no cotidiano na maior parte do mundo, incluindo o Brasil.",
        fusao: 0,
        ebulicao: 100,
        zeroAbsoluto: -273.15
    },

    "2": {
        nome: "Fahrenheit",
        simbolo: "°F",
        descricao: "Proposta por Daniel Gabriel Fahrenheit em 1724, é utilizada principalmente nos Estados Unidos em medições climáticas e cotidianas.",
        fusao: 32,
        ebulicao: 212,
        zeroAbsoluto: -459.67
    },

    "3": {
        nome: "Kelvin",
        simbolo: "K",
        descricao: "Proposta por William Thomson, Lord Kelvin, em 1848, é a escala absoluta adotada pelo Sistema Internacional de Unidades e amplamente utilizada na ciência.",
        fusao: 273.15,
        ebulicao: 373.15,
        zeroAbsoluto: 0
    },

    "4": {
        nome: "Rankine",
        simbolo: "°Ra",
        descricao: "Proposta por William Rankine em 1859, é uma escala absoluta com intervalos equivalentes aos de Fahrenheit, utilizada em determinados setores da engenharia.",
        fusao: 491.67,
        ebulicao: 671.67,
        zeroAbsoluto: 0
    },

    "5": {
        nome: "Réaumur",
        simbolo: "°Ré",
        descricao: "Proposta por René Antoine Ferchault de Réaumur em 1730, foi popular na Europa e possui uso residual na produção tradicional de queijos.",
        fusao: 0,
        ebulicao: 80,
        zeroAbsoluto: -218.52
    },

    "6": {
        nome: "Newton",
        simbolo: "°N",
        descricao: "Proposta por Isaac Newton em 1701, foi uma das primeiras escalas termométricas e atualmente possui importância principalmente histórica.",
        fusao: 0,
        ebulicao: 33,
        zeroAbsoluto: -90.1395
    },

    "7": {
        nome: "Rømer",
        simbolo: "°Rø",
        descricao: "Proposta pelo astrônomo dinamarquês Ole Rømer em 1701, foi uma das primeiras escalas calibradas e influenciou o desenvolvimento da escala Fahrenheit.",
        fusao: 7.5,
        ebulicao: 60,
        zeroAbsoluto: -135.90375
    },

    "8": {
        nome: "Delisle",
        simbolo: "°De",
        descricao: "Proposta por Joseph-Nicolas Delisle em 1732, foi utilizada historicamente na Rússia e apresenta uma escala invertida, cujos valores diminuem conforme a temperatura aumenta.",
        fusao: 150,
        ebulicao: 0,
        zeroAbsoluto: 559.725
    }
};

// Função para mostrar as informações das escalas

function mostrarEscala(escolha) {

    const escala = escalas[escolha];

    console.log("═".repeat(60));

    console.log(`Nome: ${escala.nome}`);
    console.log(`Símbolo: ${escala.simbolo}`);
    console.log(`Descrição: ${escala.descricao}`);
    console.log(`Ponto de fusão: ${escala.fusao} ${escala.simbolo}`);
    console.log(`Ponto de ebulição: ${escala.ebulicao} ${escala.simbolo}`);
    console.log(`Zero absoluto: ${escala.zeroAbsoluto} ${escala.simbolo}`);

    console.log("═".repeat(60));

}

// Listar todas as escalas

function listarEscalas() {
    for(const escolha in escalas) {
        mostrarEscala(escolha);
    }
}

// Interface visual

function interfaceConversor() {

    process.stdout.write(limparTela);

    console.log(`
╔════════════════════════════════╗
║     CONVERSOR TERMOMÉTRICO     ║
╠════════════════════════════════╣
║${String(resultado.toFixed(3)).padStart(32)}║
╠════════════════════════════════╣
║ 1. Celsius                     ║
║ 2. Fahrenheit                  ║
║ 3. Kelvin                      ║
║ 4. Rankine                     ║
║ 5. Réaumur                     ║
║ 6. Newton                      ║
║ 7. Rømer                       ║
║ 8. Delisle                     ║
╠════════════════════════════════╣
║         OUTRAS OPÇÕES          ║
╠════════════════════════════════╣
║ 9. Listar Escalas              ║
║ +. Ver Descrição de Escala     ║
║ y. Confirmar                   ║
║ n. Negar                       ║
╚════════════════════════════════╝
`);

}

// Exibe mensagens de erro

function mostrarErro(mensagem) {

    console.log(mensagem);

    rl.question("Pressione ENTER para continuar...", () => {
        conversor();
    });
}

// Lógica

function conversor() {

    interfaceConversor();

    rl.question("Deseja iniciar uma operação? (y/n)\n", (resposta) => {

        if (resposta !== "y" && resposta !== "n") {
            return mostrarErro("Opção inválida!");
        }

        if (resposta === "n") {
            rl.question("Deseja fazer uma interação diferente? (y/n)", (resposta) => {

                if (resposta !== "y" && resposta !== "n") {
                    return mostrarErro("Opção inválida!");
                }

                if (resposta === "n") {
                    rl.close();
                    return;
                }

                if (resposta === "y") {
                    rl.question("Selecione uma opção -> 9 ou +: ", (interacao) => {

                        if (!["9","+"].includes(interacao)) {
                            return mostrarErro("Interação inválida!");
                        }

                        if (interacao === "9") {

                            listarEscalas();

                            rl.question("Pressione ENTER para continuar...", () => {
                                conversor();
                                return;
                            })

                        }

                        if (interacao === "+") {
                            rl.question("Escolha a escala a ser consultada? ", (escalaEscolhida) => {

                                if (!["1","2","3","4","5","6","7","8"].includes(escalaEscolhida)) {
                                    return mostrarErro("Escala inválida!");
                                }

                                mostrarEscala(escalaEscolhida);

                                rl.question("Pressione ENTER para continuar...", () => {
                                    conversor();
                                })

                            })
                        }
                    })
                }
            })
        }

        if (resposta === "y") {
            interfaceConversor();

            rl.question("Digite um valor para sua escala inicial a ser escolhida: ", (valor) => {

                valor = valor.replace(",", ".");

                if (valor.trim() === "" || !Number.isFinite(Number(valor))) {
                    return mostrarErro("Temperatura inválida!");
                }

                valor = Number(valor); // preservação do resultado em caso de erro, agora o resultado é definido nos cases.

                rl.question("Escolha a sua escala termométrica inicial: ", (escalainicial) => {

                    if (!["1","2","3","4","5","6","7","8"].includes(escalainicial)) {
                        return mostrarErro("Escala inválida!");
                    }

                    // Validação do zero absoluto (onde ficaria a barreira numérica para a escala e se o valor do rl.question ultrapassa essa barreira)

                    const escala = escalas[escalainicial];

                    const invertida = escala.fusao > escala.ebulicao;

                    if (
                        (!invertida && valor < escala.zeroAbsoluto) ||
                        (invertida && valor > escala.zeroAbsoluto)
                    ) {
                        return mostrarErro("Temperatura abaixo do zero absoluto! Fisicamente impossível!");
                    }

                    mostrarEscala(escalainicial);

                    rl.question("Escolha a sua escala termométrica alvo: ", (escalaalvo) => {

                        if (escalainicial === escalaalvo) {
                            return mostrarErro("A escala alvo não deve ser igual a escala inicial!");
                        }

                        if (!["1","2","3","4","5","6","7","8"].includes(escalaalvo)) {
                            return mostrarErro("Escala inválida!");
                        }

                        mostrarEscala(escalaalvo);

                        const conversao = `${escalainicial}-${escalaalvo}`;

                        switch (conversao) {

                            // Celsius

                            case "1-2":
                                resultado = valor * 1.8 + 32;
                                break;

                            case "1-3":
                                resultado = valor + 273.15;
                                break;

                            case "1-4":
                                resultado = valor * 1.8 + 491.67;
                                break;

                            case "1-5":
                                resultado = valor * 0.8;
                                break;

                            case "1-6":
                                resultado = valor * 0.33;
                                break;

                            case "1-7":
                                resultado = valor * 0.525 + 7.5;
                                break;

                            case "1-8":
                                resultado = (100 - valor) * 1.5;
                                break;


                            // Fahrenheit

                            case "2-1":
                                resultado = (valor - 32) / 1.8;
                                break;

                            case "2-3":
                                resultado = (valor - 32) / 1.8 + 273.15;
                                break;

                            case "2-4":
                                resultado = valor + 459.67;
                                break;

                            case "2-5":
                                resultado = ((valor - 32) / 1.8) * 0.8;
                                break;

                            case "2-6":
                                resultado = ((valor - 32) / 1.8) * 0.33;
                                break;

                            case "2-7":
                                resultado = ((valor - 32) / 1.8) * 0.525 + 7.5;
                                break;

                            case "2-8":
                                resultado = (212 - valor) / 1.2;
                                break;


                            // Kelvin

                            case "3-1":
                                resultado = valor - 273.15;
                                break;

                            case "3-2":
                                resultado = valor * 1.8 - 459.67;
                                break;

                            case "3-4":
                                resultado = valor * 1.8;
                                break;

                            case "3-5":
                                resultado = (valor - 273.15) * 0.8;
                                break;

                            case "3-6":
                                resultado = (valor - 273.15) * 0.33;
                                break;

                            case "3-7":
                                resultado = (valor - 273.15) * 0.525 + 7.5;
                                break;

                            case "3-8":
                                resultado = (373.15 - valor) * 1.5;
                                break;


                            // Rankine

                            case "4-1":
                                resultado = (valor - 491.67) / 1.8;
                                break;

                            case "4-2":
                                resultado = valor - 459.67;
                                break;

                            case "4-3":
                                resultado = valor / 1.8;
                                break;

                            case "4-5":
                                resultado = ((valor - 491.67) / 1.8) * 0.8;
                                break;

                            case "4-6":
                                resultado = ((valor - 491.67) / 1.8) * 0.33;
                                break;

                            case "4-7":
                                resultado = ((valor - 491.67) / 1.8) * 0.525 + 7.5;
                                break;

                            case "4-8":
                                resultado = (671.67 - valor) / 1.2;
                                break;


                            // Réaumur

                            case "5-1":
                                resultado = valor * 1.25;
                                break;

                            case "5-2":
                                resultado = valor * 2.25 + 32;
                                break;

                            case "5-3":
                                resultado = valor * 1.25 + 273.15;
                                break;

                            case "5-4":
                                resultado = valor * 2.25 + 491.67;
                                break;

                            case "5-6":
                                resultado = valor * 0.4125;
                                break;

                            case "5-7":
                                resultado = valor * 0.65625 + 7.5;
                                break;

                            case "5-8":
                                resultado = 150 - valor * 1.875;
                                break;


                            // Newton

                            case "6-1":
                                resultado = valor / 0.33;
                                break;

                            case "6-2":
                                resultado = (valor / 0.33) * 1.8 + 32;
                                break;

                            case "6-3":
                                resultado = valor / 0.33 + 273.15;
                                break;

                            case "6-4":
                                resultado = (valor / 0.33) * 1.8 + 491.67;
                                break;

                            case "6-5":
                                resultado = (valor / 0.33) * 0.8;
                                break;

                            case "6-7":
                                resultado = (valor / 0.33) * 0.525 + 7.5;
                                break;

                            case "6-8":
                                resultado = (100 - valor / 0.33) * 1.5;
                                break;


                            // Rømer

                            case "7-1":
                                resultado = (valor - 7.5) / 0.525;
                                break;

                            case "7-2":
                                resultado = ((valor - 7.5) / 0.525) * 1.8 + 32;
                                break;

                            case "7-3":
                                resultado = (valor - 7.5) / 0.525 + 273.15;
                                break;

                            case "7-4":
                                resultado = ((valor - 7.5) / 0.525) * 1.8 + 491.67;
                                break;

                            case "7-5":
                                resultado = ((valor - 7.5) / 0.525) * 0.8;
                                break;

                            case "7-6":
                                resultado = ((valor - 7.5) / 0.525) * 0.33;
                                break;

                            case "7-8":
                                resultado = (60 - valor) / 0.35;
                                break;


                            // Delisle

                            case "8-1":
                                resultado = 100 - valor / 1.5;
                                break;

                            case "8-2":
                                resultado = 212 - valor * 1.2;
                                break;

                            case "8-3":
                                resultado = 373.15 - valor / 1.5;
                                break;

                            case "8-4":
                                resultado = 671.67 - valor * 1.2;
                                break;

                            case "8-5":
                                resultado = 80 - (valor / 1.5) * 0.8;
                                break;

                            case "8-6":
                                resultado = 33 - valor * 0.22;
                                break;

                            case "8-7":
                                resultado = 60 - valor * 0.35;
                                break;


                            default:
                                return mostrarErro("Interação inválida!");
                        }

                        rl.question("Pressione ENTER para visualizar o resultado...", () => {
                            conversor();
                        });

                    });
                });
            });

        }

    });
}

conversor();
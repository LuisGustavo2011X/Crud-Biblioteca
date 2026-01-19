const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

let carros = [];
let proximoID = 1;

function perguntar(texto, callback) {
    rl.question(texto, (resposta) => {
        callback(resposta);
    })
}

function acharIndicePorId(id){
    for(let i =0; i < carros.length; i++) {
        if (carros[i].id === id) {
            return i;
        }
    }
    return -1
}
function cadastrarCarro () {
    console.log("\n Cadastrar Carro");

    perguntar("Marca: ", (marca) => {
        perguntar("Modelo: ", (modelo) => {
            perguntar("Ano: ", (anoStr) => {
                perguntar("Placa: ", (placa) => {
                    marca = marca.trim();
                    modelo = modelo.trim();
                    const ano = Number(anoStr);
                    placa = placa.trim().toUpperCase();

                    if (!marca || !modelo || !placa || Number.isNaN(ano)) {
                        console.log("ERRO: Dados errados");
                        return menu();
                    }

                    for (let i = 0; i < carros.length; i++) {
                        if (carros[i].placa === placa) {
                            console.log("ERRO: Placa já existe")
                            return menu();
                        }
                    }

                    const carro = {
                        id: proximoID,
                        marca: marca,
                        modelo: modelo,
                        ano: ano,
                        placa: placa,

                    }

                    carros.push(carro)
                    proximoID++

                    console.log("Carro cadastrado com sucesso!!! ID: ", carro.id);

                    menu()

                })
            })
        })
    })
}

function listarCarros() {
    console.log("LISTAR CARROS");

    if (carros.length === 0) {
        console.log("Nenhum Carro cadastrado.");
        return menu()
    }

    for (let i = 0; i < carros.length; i++) {
        console.log("Carro cadastrado.");
        const c = carros[i];
        console.log(
            "ID: ", c.id,
            "| Marca: ", c.marca,
            "| Modelo: ", c.modelo,
            "| Ano: ", c.ano,
            "| Placa: ", c.placa
        )
    }
    menu()
}

function deletarCarro() {
    console.log("Deletar Carro");

    perguntar("Digite o ID: ", (idStr) => {
        const id = Number(idStr);
        if (Number.isNaN(id)) {
            console.log("Erro: ID invalido")
            return menu();
        }

        const posicao = acharIndicePorId(id);

        if (posicao === -1) {
            console.log("Carro não encontrado");
            return menu();
        }

        carros.splice(posicao, 1);

        console.log("Deletado com sucesso");
        menu();
    })
}

function editarCarro() {
    console.log("editar Carro");

    perguntar("Digite o ID: ", (idStr) => {
        const id = Number(idStr);
        if (Number.isNaN(id)) {
            console.log("Erro: ID invalido")
            return menu();
        }

        const posicao = acharIndicePorId(id);

        if (posicao === -1) {
            console.log("Carro não encontrado");
            return menu();
        }

        const carro = carros[posicao];

        perguntar(`Nova marca(${carro.marca})`, (novaMarca) => {
            perguntar(`Novo modelo(${carro.modelo})`, (novoModelo) => {
                perguntar(`Novo ano (${carro.ano})`, (novoAno) => {
                    perguntar(`Nova placa (${carro.placa})`, (novaPlaca) => {
                        novaMarca = novaMarca.trim();
                        if (novaMarca) {
                            carro.marca = novaMarca;
                        }

                        novoModelo = novoModelo.trim();
                        if (novoModelo) {
                            carro.modelo = novoModelo;
                        }

                        novoAno = novoAno.trim();
                        if (novoAno) {
                            const nAno = Number(novoAno);

                            if (Number.isNaN(nAno)) {
                                console.log("ERRO: Valor Errado");
                            }

                            carro.ano = novoAno;
                        }

                        novaPlaca = novaPlaca.trim().toUpperCase();
                        if (novaPlaca) {
                            for(let i = 0; i < carro.length; i++) {
                                if (carros [i].placa === novaPlaca && carro[i].id !== carro.id) {
                                    console.log("ERRO: Placa já existe")
                                return menu ();
                                }
                            }
                            carro.placa = novaPlaca;
                        }

                        console.log("Carro atualizado com sucesso!");
                        menu();
                    })
                })
            })
        })
    })
}

function vizualizarCarro() {
    console.log("Vizualizar carro")
    perguntar("Digite o ID: ", (idStr) => {
        const id = Number(idStr);
        if (Number.isNaN(id)) {
            console.log("Erro: ID invalido")
            return menu();
        }

        const posicao = acharIndicePorId(id);

        if (posicao === -1) {
            console.log("Carro não encontrado");
            return menu();
        }
        const carro = carros[posicao];

        
            console.log(
                'ID: ', carro.id,
                '| Marca: ', carro.marca,
                '| Modelo: ', carro.modelo,
                '| Ano: ', carro.ano,
                '| Placa: ', carro.placa
            )
        

        menu();

    });
}

function mostrarMenu() {
    console.log("\n=========================");
    console.log("CRUD - LOCADORA DE CARROS");
    console.log("==========================")
    console.log("1) Cadastrar carro");
    console.log("2) Listar carros");
    console.log("3) Vizualizar carro (por ID)");
    console.log("4) Editar um carro");
    console.log("5) Deletar um carro");
    console.log("0) Sair");
    console.log("============================");
}

function menu() {
    mostrarMenu()

    perguntar("Escolha uma opção: ", (opcao) => {
        opcao = opcao.trim();
        switch (opcao) {
            case "1":
                cadastrarCarro();
                break;
            case "2":
                listarCarros();
                break;
            case "3":
                vizualizarCarro();
                break;
            case "4":
                editarCarro();
                break;
            case "5":
                deletarCarro();
                break
            case "0":
                console.log("Saindo ..");
                rl.close();
                break;
            default:
                console.log("Opção Inválida")
                menu();
                break;
        }
    }
    )
}


menu();

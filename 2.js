const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

let disponivel = [];
let emprestimo = [];

let livros = [];
let proximoID = 1;

const dias = 7;
const multa = 2;

const prazo = [];


function perguntar(texto, callback) {
    rl.question(texto, (resposta) => {
        callback(resposta);
    })
}

function acharLivroPorIndicePorId(id){
    for(let i =0; i < livros.length; i++) {
        if (livros[i].id === id) {
            return i;
        }
    }
    return -1
}
function cadastrarLivros () {
    console.log("\n Cadastrar livros");

    perguntar("Titulo: ", (titulo) => {
        perguntar("Autor: ", (autor) => {
            perguntar("Ano: ", (anoStr) => {
                
                    titulo = titulo.trim();
                    autor = autor.trim();
                    const ano = Number(anoStr);
                

                    if (!titulo || !autor || !disponivel || Number.isNaN(ano)) {
                        console.log("ERRO: Dados errados");
                        return menu();
                    }

                    for (let i = 0; i < livros.length; i++) {
                        if (livros[i].disponivel === emprestimo) {
                            disponivel = false;
                            console.log("ERRO: livro já indisponivel")
                            return menu();
                        }
                    }

                    const livro = {
                        id: proximoID,
                        titulo: titulo,
                        autor: autor,
                        ano: ano,
                        disponivel: disponivel,
                    }

                    livros.push(livro)
                    proximoID++

                    console.log("livro cadastrado com sucesso!!! ID: ", livro.id);

                    menu()

                })
            })
        })
    }
function listarLivros() {
    console.log("LISTAR LIVROS");

    if (livros.length === 0) {
        console.log("Nenhum Livro cadastrado.");
        return menu()
    }
    for (let i = 0; i < livros.length; i++) {
        console.log("Livro cadastrado.");
        if (livros[i].disponivel === emprestimo) {
            disponivel = false;
            console.log("Livro indisponivel");
            return menu()
        }
        const l = livros[i];
        console.log(
            "ID: ", l.id,
            "| Titulo: ", l.titulo,
            "| Autor: ", l.autor,
            "| Ano: ", l.ano,
            "| Disponivel: ", l.disponivel
        )
    }
    menu()
}
function vizualizarLivro() {
    console.log("Vizualizar Livro")
    perguntar("Digite o ID: ", (idStr) => {
        const id = Number(idStr);
        if (Number.isNaN(id)) {
            console.log("Erro: ID invalido")
            return menu();
        }

        const posicao = acharLivroPorIndicePorId(id);

        if (posicao === -1) {
            console.log("Livro não encontrado");
            return menu();
        }

        const livro = livros[posicao];

        
            console.log(
                'ID: ', livro.id,
                '| Titulo: ', livro.titulo,
                '| Autor: ', livro.autor,
                '| Ano: ', livro.ano,
                '| Disponivel: ', livro.disponivel
            )
        

        menu();

    });
}
function editarLivro() {
    console.log("editar Livro");

    perguntar("Digite o ID: ", (idStr) => {
        const id = Number(idStr);
        if (Number.isNaN(id)) {
            console.log("Erro: ID invalido")
            return menu();
        }

        const posicao = acharLivroPorIndicePorId(id);

        if (posicao === -1) {
            console.log("Livro não encontrado");
            return menu();
        }

        const livro = livros[posicao];

        perguntar(`Novo titulo(${livro.titulo})`, (novoTitulo) => {
            perguntar(`Novo autor(${livro.autor})`, (novoAutor) => {
                perguntar(`Novo ano (${livro.ano})`, (novoAno) => {
                        novoTitulo = novoTitulo.trim();
                        if (novoTitulo) {
                            livro.titulo = novoTitulo;
                        }

                        novoAutor = novoAutor.trim();
                        if (novoAutor) {
                            livro.autor = novoAutor;
                        }

                        novoAno = novoAno.trim();
                        if (novoAno) {
                            const nAno = Number(novoAno);

                            if (Number.isNaN(nAno)) {
                                console.log("ERRO: Valor Errado");
                            }

                            livro.ano = novoAno;
                        }

                        console.log("Livro atualizado com sucesso!");
                        menu();
                    })
                })
            })
        })
    }
    function deletarLivro() {
        console.log("Deletar livro");
    
        perguntar("Digite o ID: ", (idStr) => {
            const id = Number(idStr);
            if (Number.isNaN(id)) {
                console.log("Erro: ID invalido")
                return menu();
            }
    
            const posicao = acharLivroPorIndicePorId(id);
    
            if (posicao === -1) {
                console.log("livro não encontrado");
                return menu();
            }
            livros.splice(posicao, 1);

            console.log("Deletado com sucesso");
            menu();
        })
    }
    function emprestarLivro() {
        console.log("Emprestar Livro");
        perguntar("ID do livro: ", (livroId) => {
            perguntar("Nome do aluno: ", (nomeAluno) => {
                perguntar("Dias: ", (diasStr) => {
                    
                        livroId = livroId.trim();
                        nomeAluno = nomeAluno.trim();
                        const dias = Number(diasStr);
                        
                        const ativo = true;
                        const finalizado = false;
                        if (livros.ativo === finalizado) {
                            ativo = false;
                            console.log("Livro finalizado");
                            return menu()
                        }


    
                        if (!nomeAluno || Number.isNaN(dias) || Number.isNaN (livroId)) {
                            console.log("ERRO: Dados errados");
                            return menu();
                        }
    
                        for (let i = 0; i < livros.length; i++) {
                            if (livros[i].disponivel === emprestimo) {
                                disponivel = false;
                                console.log("ERRO: livro indisponivel")
                                return menu();
                            }
                        }
    
                        const livro = {
                            id: proximoID,
                            nomeAluno: nomeAluno,
                            livroId: livroId,
                            dias: dias,
                            status: ativo
    
                        }
    
                        livros.push(livro)
                        proximoID++
    
                        console.log("livro emprestado com sucesso!!! ID: ", livro.id);
    
                        menu()
                    })
                })
            })
        }
     
     function devolverLivro () {
        console.log("Devolver livro");
        perguntar("Digite o ID: ", (idStr) => {
            const id = Number(idStr);
            if (Number.isNaN(id)) {
                console.log("Erro: ID invalido")
                return menu();
            }
    
            const posicao = acharLivroPorIndicePorId(id);
            
            if (posicao === -1) {
                console.log("Livro não encontrado");
                return menu();
            }
            
            let emprestimos = null;
            
            for (let i = 0; i < emprestimo.length; i++) {
                if ( emprestimo[i].livroid ===  id && emprestimo[i].devolução === null) {
                    emprestimo = emprestimos[i];
                    break;
                }
            }

            if(emprestimo === null) {
                console.log("Sem empréstimo ativo")
                return menu ();
            }

            let hoje = new Date();
            let dias = Math.floor(
                (hoje - emprestimo.dataDoEmprestimo) / (1000 * 60 * 60 * 24)
        );

        if (dias > prazo) {
            emprestimo.multa = (dias - prazo) * multaPorDia;
        }

        emprestimo.devolucao = hoje;
        livros[posicao].disponivel = true
            console.log("Devolvido com sucesso");
            if (emprestimo.multa > 0) {
                console.log("Multa: R$, ",emprestimo.multa.toFind[2]);
            }

            menu();
        });
    }
    function listarEmprestimos () {
        console.log("Empréstimos");
        if (livros.length === 0) {
            console.log("Nenhum empréstimo.");
            return menu()
        }
        for (let i = 0; i < emprestimo.length; i++) {
           let e = emprestimo[i];
             console.log(
                "ID: ", e.id,
                "Livro: ", e.livro,
                "Nome do aluno: ", e.nomeAluno,
                "Data do empréstimo: ", e.dataDoEmprestimo.toLocalDateString(),
                "Devolução: ", 
                e.devolucao ? e.devolucao.toLocalDateString(): 'Em aberto',
                "Multa: R$", e.multa,toFixed(2)
             );
             menu();
            }
        }
    
    function listarEmprestimosAtivos () {
        let tem = false;

        for(let i = 0; i = emprestimo.length; i++) {
            if(emprestimo[i].devolucao === null) {
                tem = true;
                console.log(
                    "ID: ", emprestimo[i].id,
                    "Livro: ", emprestimo[i].livro,
                    "Data: ". emprestimo[i].dataDoEmprestimo.toLocalDateString()
                );
            }
        }
        if (!tem) {
            console.log("Nenhum empréstimo ativo");
        }

        menu();

    }
     
    
    function mostrarMenu() {
        console.log("\n=========================");
        console.log("CRUD - BIBLIOTECA ESCOLAR");
        console.log("==========================")
        console.log("1) Cadastrar livro");
        console.log("2) Listar livros");
        console.log("3) Vizualizar livro (por ID)");
        console.log("4) Editar um livo");
        console.log("5) Deletar um livro");
        console.log("6) Emprestar livro");
        console.log("7) Devolver livro");
        console.log("8) Listar empréstimos");
        console.log("9) Listar empréstimos ativos")
        console.log("10) Sair");
        console.log("============================");
    }
    
    function menu() {
        mostrarMenu()
    
        perguntar("Escolha uma opção: ", (opcao) => {
            opcao = opcao.trim();
            switch (opcao) {
                case "1":
                    cadastrarLivros();
                    break;
                case "2":
                    listarLivros();
                    break;
                case "3":
                    vizualizarLivro();
                    break;
                case "4":
                    editarLivro();
                    break;
                case "5":
                    deletarLivro();
                    break;
                case  "6":
                    emprestarLivro();
                    break;
                case "7":
                    devolverLivro();
                    break;
                case "8":
                    listarEmprestimos();
                    break;
                case "9":
                    listarEmprestimosAtivos();
                    break
                case "10":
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


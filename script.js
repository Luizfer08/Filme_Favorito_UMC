var escolha = parseInt(prompt(`Escolha seu estilo de filme:
    1 - Ação
    2 - Comédia
    3 - Drama
    4 - Terror
    5 - Ficção Científica
    6 - Romance`))

switch (escolha) {
    case 1:
        document.write("Seu estilo de filme favorito é Ação")
        break;
    case 2:
        document.write("Seu estilo de filme favorito é Comédia")
        break;
    case 3:
        document.write("Seu estilo de filme favorito é Drama")
        break;
    case 4:
        document.write("Seu estilo de filme favorito é Terror")
        break;
    case 5:
        document.write("Seu estilo de filme favorito é Ficção Científica")
        break;
    case 6:
        document.write("Seu estilo de filme favorito é Romance")
        break;
    default:
        document.write("Opção inválida escolha de 1 a 6 !")
}
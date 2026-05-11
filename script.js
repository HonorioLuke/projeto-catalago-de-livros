const formLivro = document.getElementById('formulario-livro');
const entradaId = document.getElementById('id-do-livro');
const entradatTitulo = document.getElementById('titulo');
const entradaAutor = document.getElementById('autor');
const listaLivros = document.getElementById('tabela-livros');
const btnCancelar = document.getElementById('btn-cancelar');
const btnVerLivros = document.getElementById('btn-ver-livros');
const btnEsconderLivros = document.getElementById('btn-esconder-livros');

const link_da_API = 'https://livros.acilab.com.br/api/livros';

formLivro.addEventListener('submit', async (evento) => {
    evento.preventDefault(); // Evita o recarregamento da página

    // Montamos o objeto que a API espera
    const livro = {
        titulo: entradatTitulo.value,
        autor: entradaAutor.value
    };

    const id = entradaId.value;
    
    try {
        if (id) {
            // Se tem ID, é Edição (PUT)
            await fetch(`${link_da_API}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(livro)
            });
        } else {
            // Se não tem ID, é Criação (POST)
            await fetch(link_da_API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(livro)
            });
        }

        // Limpa o formulário e recarrega a lista
        resetarFormulario();
        carregarLivros();
    } catch (erro) {
        console.error('Erro ao tentar salvar o livro:', erro);
        alert('Teve um erro. Tente novamente.');
    }
});

function resetarFormulario() {
    formLivro.reset();
    entradaId.value = '';
    btnCancelar.classList.add('hidden'); // Esconde o botão de cancelar
}

async function carregarLivros() {
    try {
        const resposta = await fetch(link_da_API);
        const livros = await resposta.json();

        // Limpa a lista atual no HTML antes de renderizar a nova
        listaLivros.innerHTML = '';

        livros.forEach(livro => {
            const li = document.createElement('li');
            
            // Versão simplificada: apenas os dados puros e os botões
            li.innerHTML = `
                ${livro.titulo} - ${livro.autor} 
                <button onclick="prepararEdicao(${livro.id}, '${livro.titulo}', '${livro.autor}')">Editar</button>
                <button onclick="excluirLivro(${livro.id})">Excluir</button>
            `;
            
            listaLivros.appendChild(li);
        });
    } catch (erro) {
        console.error('Erro:', erro);
        listaLivros.innerHTML = '<li>Erro ao carregar dados.</li>';
    }
}

// Preenche o formulário para edição
function prepararEdicao(id, titulo, autor) {
    entradaId.value = id;
    entradatTitulo.value = titulo;
    entradaAutor.value = autor;
    
    // Mostra o botão de cancelar
    btnCancelar.classList.remove('hidden');
    window.scrollTo(0, 0); // Sobe a página para o formulário
}

// Botão de cancelar edição limpa o form
btnCancelar.addEventListener('click', resetarFormulario);

// Função para excluir um livro
async function excluirLivro(id) {
    if (!confirm('Tem certeza que deseja excluir este livro?')) return;

    try {
        await fetch(`${link_da_API}/${id}`, {
            method: 'DELETE'
        });
        carregarLivros(); // Recarrega a lista após excluir
    } catch (erro) {
        console.error('Erro ao excluir livro:', erro);
        alert('Ocorreu um erro ao excluir o livro.');
    }
}

// Evento para MOSTRAR os livros
btnVerLivros.addEventListener('click', () => {
    carregarLivros(); // Busca os livros na API
    
    listaLivros.classList.remove('hidden'); // Mostra a lista
    btnVerLivros.classList.add('hidden'); // Esconde o botão de Mostrar
    btnEsconderLivros.classList.remove('hidden'); // Mostra o botão de Esconder
});

// Evento para ESCONDER os livros
btnEsconderLivros.addEventListener('click', () => {
    listaLivros.classList.add('hidden'); // Esconde a lista
    btnEsconderLivros.classList.add('hidden'); // Esconde o botão de Esconder
    btnVerLivros.classList.remove('hidden'); // Mostra o botão de Mostrar de volta
});


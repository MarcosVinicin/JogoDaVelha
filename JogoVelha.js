 const celulas = document.querySelectorAll('.cell');
        const statusTela = document.getElementById('status');
        const botaoReiniciar = document.getElementById('reset-button');
        const caixaMensagem = document.getElementById('message-box');
        
        let jogoAtivo = true;
        let jogadorAtual = 'X';
        let estadoJogo = ['', '', '', '', '', '', '', '', ''];

        const condicoesVitoria = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        function lidarComCliqueNaCelula(evento) {
            const celulaClicada = evento.target;
            const indice = parseInt(celulaClicada.getAttribute('data-index'));

            if (estadoJogo[indice] !== '' || !jogoAtivo) {
                return;
            }

            estadoJogo[indice] = jogadorAtual;
            
            celulaClicada.innerHTML = jogadorAtual;
            celulaClicada.classList.add(jogadorAtual.toLowerCase());

            checarResultado();
        }

        function checarResultado() {
            let houveVitoria = false;
            
            for (let i = 0; i < condicoesVitoria.length; i++) {
                const condicao = condicoesVitoria[i];
                let a = estadoJogo[condicao[0]];
                let b = estadoJogo[condicao[1]];
                let c = estadoJogo[condicao[2]];

                if (a === '' || b === '' || c === '') {
                    continue;
                }
                
                if (a === b && a === c) {
                    houveVitoria = true;
                    break;
                }
            }

            if (houveVitoria) {
                jogoAtivo = false;
                statusTela.innerHTML = `Vencedor: ${jogadorAtual}!`;
                mostrarMensagem(`O Jogador ${jogadorAtual} VENCEU! 🎉`);
                return;
            }

            let houveEmpate = !estadoJogo.includes('');
            if (houveEmpate) {
                jogoAtivo = false;
                statusTela.innerHTML = 'Fim de Jogo: Empate!';
                mostrarMensagem('EMPATE! Tente Novamente. 🤝');
                return;
            }

            trocarJogador();
        }

        function trocarJogador() {
            jogadorAtual = jogadorAtual === 'X' ? 'O' : 'X';
            statusTela.innerHTML = `Vez do Jogador ${jogadorAtual}`;
        }
        
        function mostrarMensagem(mensagem) {
            caixaMensagem.innerHTML = mensagem;
            caixaMensagem.classList.add('active');
        }

        function reiniciarJogo() {
            jogoAtivo = true;
            jogadorAtual = 'X';
            estadoJogo = ['', '', '', '', '', '', '', '', ''];
            
            statusTela.innerHTML = `Vez do Jogador X`;
            caixaMensagem.classList.remove('active');

            celulas.forEach(celula => {
                celula.innerHTML = '';
                celula.classList.remove('x', 'o');
            });
        }

        celulas.forEach(celula => {
            celula.addEventListener('click', lidarComCliqueNaCelula);
        });

        botaoReiniciar.addEventListener('click', reiniciarJogo);
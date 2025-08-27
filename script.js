// Partes da mensagem - três componentes diferentes
        const comecos = [
            "Acredite em si mesmo e",
            "Cada dia é uma nova oportunidade para",
            "Grandes coisas nunca vêm de",
            "O sucesso nasce do querer, da determinação e",
            "Não espere por oportunidades,"
        ];
        
        const meios = [
            "todos os seus sonhos podem se tornar realidade",
            "a perseverança é a mãe da boa sorte",
            "as estrelas estão alinhadas a seu favor",
            "a vida reserva surpresas incríveis",
            "o universo conspira a seu favor"
        ];
        
        const fins = [
            "se você persistir em seus objetivos!",
            "basta dar o primeiro passo!",
            "mantenha o foco e a determinação!",
            "espalhe amor e bondade por onde passar!",
            "e lembre-se: você é capaz de tudo!"
        ];
        
        // Elementos do DOM
        const messageDisplay = document.getElementById('messageDisplay');
        const generateBtn = document.getElementById('generateBtn');
        const copyBtn = document.getElementById('copyBtn');
        const shareBtn = document.getElementById('shareBtn');
        const historyList = document.getElementById('historyList');
        
        // Histórico de mensagens
        let messageHistory = [];
        
        // Gerar mensagem aleatória
        function generateMessage() {
            const comecoAleatorio = comecos[Math.floor(Math.random() * comecos.length)];
            const meioAleatorio = meios[Math.floor(Math.random() * meios.length)];
            const fimAleatorio = fins[Math.floor(Math.random() * fins.length)];
            
            return `${comecoAleatorio} ${meioAleatorio} ${fimAleatorio}`;
        }
        
        // Atualizar a exibição da mensagem
        function updateMessage() {
            const newMessage = generateMessage();
            messageDisplay.textContent = newMessage;
            
            // Adicionar ao histórico
            messageHistory.unshift(newMessage);
            if (messageHistory.length > 5) {
                messageHistory.pop();
            }
            
            updateHistory();
        }
        
        // Atualizar a lista de histórico
        function updateHistory() {
            historyList.innerHTML = '';
            messageHistory.forEach((msg, index) => {
                const historyItem = document.createElement('div');
                historyItem.className = 'history-item';
                historyItem.textContent = `${index + 1}. ${msg}`;
                historyList.appendChild(historyItem);
            });
        }
        
        // Copiar mensagem para a área de transferência
        function copyMessage() {
            const message = messageDisplay.textContent;
            navigator.clipboard.writeText(message).then(() => {
                alert('Mensagem copiada para a área de transferência!');
            }).catch(err => {
                console.error('Erro ao copiar mensagem: ', err);
                alert('Não foi possível copiar a mensagem.');
            });
        }
        
        // Compartilhar mensagem
        function shareMessage() {
            const message = messageDisplay.textContent;
            if (navigator.share) {
                navigator.share({
                    title: 'Mensagem Inspiradora',
                    text: message,
                    url: window.location.href
                }).catch(err => {
                    console.error('Erro ao compartilhar: ', err);
                });
            } else {
                alert(`Seu navegador não suporta a API de compartilhamento. Mensagem: ${message}`);
            }
        }
        
        // Event listeners
        generateBtn.addEventListener('click', updateMessage);
        copyBtn.addEventListener('click', copyMessage);
        shareBtn.addEventListener('click', shareMessage);
        
        // Gerar uma mensagem inicial
        updateMessage();
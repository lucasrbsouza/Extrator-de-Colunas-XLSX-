// Aguarda o DOM estar pronto
document.addEventListener('DOMContentLoaded', () => {

    // --- Seleção de Elementos (cache) ---
    const form = document.getElementById('upload-form');
    const fileInput = document.getElementById('file-input');
    const fileDropArea = document.querySelector('.file-drop-area');
    const fileMsg = document.querySelector('.file-msg');
    
    const submitButton = document.getElementById('submit-button');
    const buttonText = document.querySelector('.button-text');
    const spinner = document.querySelector('.spinner');
    
    const resultContainer = document.getElementById('result-container');
    const resultText = document.getElementById('result-text');
    const errorContainer = document.getElementById('error-container');
    const errorText = document.getElementById('error-text');
    
    const copyButton = document.getElementById('copy-button');
    const copyFeedback = document.getElementById('copy-feedback');

    // --- Lógica de Upload (Core) ---
    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Impede o envio padrão do formulário
        
        const file = fileInput.files[0];
        if (!file) {
            showError('Por favor, selecione um arquivo.');
            return;
        }

        // Cria o FormData para enviar o arquivo
        const formData = new FormData();
        formData.append('file', file);

        // Reseta a UI para o estado de "carregando"
        showLoading(true);
        hideError();
        hideResult();

        try {
            const response = await fetch('/api/extract', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                // Se a API retornar um erro (400, 500 etc)
                throw new Error(data.error || 'Erro desconhecido no servidor.');
            }

            // Sucesso
            showResult(data.columns);

        } catch (error) {
            // Se houver erro de rede ou da API
            showError(error.message);
        } finally {
            // Garante que o loading pare
            showLoading(false);
        }
    });

    // --- Funções Auxiliares de UI (Manutenibilidade) ---
    
    function showLoading(isLoading) {
        if (isLoading) {
            buttonText.classList.add('hidden');
            spinner.classList.remove('hidden');
            submitButton.disabled = true;
        } else {
            buttonText.classList.remove('hidden');
            spinner.classList.add('hidden');
            submitButton.disabled = false;
        }
    }

    function showResult(columns) {
        resultText.textContent = columns;
        resultContainer.classList.remove('hidden');
    }

    function hideResult() {
        resultContainer.classList.add('hidden');
        resultText.textContent = '';
        copyFeedback.textContent = '';
    }

    function showError(message) {
        errorText.textContent = message;
        errorContainer.classList.remove('hidden');
    }

    function hideError() {
        errorContainer.classList.add('hidden');
        errorText.textContent = '';
    }

    // --- UX: Drag and Drop ---
    fileDropArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileDropArea.classList.add('dragover');
    });

    fileDropArea.addEventListener('dragleave', () => {
        fileDropArea.classList.remove('dragover');
    });

    fileDropArea.addEventListener('drop', (e) => {
        e.preventDefault();
        fileDropArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            // Valida se é .xlsx
            if (files[0].name.endsWith('.xlsx')) {
                fileInput.files = files; // Coloca o arquivo no input
                fileMsg.textContent = files[0].name; // Mostra o nome do arquivo
                hideError(); // Limpa erros antigos
            } else {
                showError('Arquivo inválido. Apenas .xlsx é permitido.');
                fileMsg.textContent = 'Arraste e solte o arquivo .xlsx aqui';
            }
        }
    });

    // UX: Atualiza o nome do arquivo ao selecionar pelo clique
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            fileMsg.textContent = fileInput.files[0].name;
            hideError();
        } else {
            fileMsg.textContent = 'Arraste e solte o arquivo .xlsx aqui';
        }
    });

    // --- UX: Botão de Copiar ---
    copyButton.addEventListener('click', () => {
        navigator.clipboard.writeText(resultText.textContent)
            .then(() => {
                copyFeedback.textContent = 'Copiado!';
                setTimeout(() => { copyFeedback.textContent = ''; }, 2000);
            })
            .catch(() => {
                copyFeedback.textContent = 'Falha ao copiar';
            });
    });

});
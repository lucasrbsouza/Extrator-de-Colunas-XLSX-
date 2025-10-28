from flask import Flask, request, render_template, jsonify
from colum_extractor import extract_columns_from_xlsx, ExtractionError

app = Flask(__name__)

# --- Rota do Frontend ---

@app.route('/')
def index():
    """
    Serve a página principal (index.html).
    """
    return render_template('index.html')

# --- Rota da API ---

@app.route('/api/extract', methods=['POST'])
def api_extract():
    """
    Endpoint da API para extrair colunas do arquivo enviado.
    """
    # 1. Validação da Requisição (Guarda de entrada)
    if 'file' not in request.files:
        return jsonify({"error": "Nenhum arquivo enviado."}), 400
    
    file = request.files['file']

    if file.filename == '':
        return jsonify({"error": "Nenhum arquivo selecionado."}), 400

    if not file.filename.endswith('.xlsx'):
        return jsonify({"error": "Formato de arquivo inválido. Envie apenas .xlsx"}), 400

    # 2. Lógica de Negócio (Delegação para o serviço)
    try:
        column_string = extract_columns_from_xlsx(file)
        # 3. Resposta de Sucesso
        return jsonify({"columns": column_string}), 200
        
    except ExtractionError as e:
        # 4. Resposta de Erro (controlado)
        return jsonify({"error": str(e)}), 400

# --- Inicialização ---

if __name__ == '__main__':
    app.run(debug=True) # Mude para debug=False em produção
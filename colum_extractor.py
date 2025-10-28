import openpyxl
from io import BytesIO


class ExtractionError(Exception):
    """Exceção customizada para erros de extração."""

    pass


def extract_columns_from_xlsx(file_storage):
    """
    Serviço para extrair nomes de colunas de um arquivo XLSX em memória.

    Args:
        file_storage (FileStorage): O objeto de arquivo vindo do request.

    Returns:
        str: Uma string com nomes de colunas separados por vírgula.

    Raises:
        ExtractionError: Se o arquivo estiver vazio, corrompido ou a primeira linha não tiver dados.
    """
    try:
        # Usamos BytesIO para ler o arquivo em memória sem salvá-lo em disco.
        # 'read_only=True' e 'max_row=1' são otimizações cruciais.
        # Isso faz o openpyxl ler APENAS a primeira linha do arquivo.
        workbook = openpyxl.load_workbook(
            BytesIO(file_storage.read()), read_only=True, data_only=True
        )
        sheet = workbook.active

        columns = []
        # Itera apenas sobre a primeira linha (sheet[1])
        for cell in sheet[1]:
            if cell.value is not None:
                columns.append(str(cell.value).strip())

        workbook.close()

        if not columns:
            raise ExtractionError("Arquivo vazio ou primeira linha sem dados.")

        # Retorna a string formatada
        return ", ".join(columns)

    except openpyxl.utils.exceptions.InvalidFileException:
        raise ExtractionError(
            "Arquivo inválido. Por favor, envie um arquivo .xlsx válido."
        )
    except Exception as e:
        # Captura outros erros inesperados (ex: permissão de leitura)
        raise ExtractionError(f"Ocorreu um erro inesperado: {str(e)}")


import read_file as rf
import current_date as cd
import create_file as cf
import json


def save_file(
    titulo="teste titulo",
    solicitante="teste solicitante",
    profissao="teste profissao",
    setor="teste setor",
    descricao="teste descricao",
    solucao="teste solucao",
    id_num=1,
):
    file_path = rf.read_file()[0]

    try:
        with open(file_path, "r") as jf:
            old_file = json.load(jf) or {}
    except:
        old_file = {}
        cf.create_file()

    # Verifica duplicata
    duplicate_found = False
    if old_file:
        for ticket in old_file.values():
            if (
                ticket["titulo"] == titulo
                and ticket["solicitante"] == solicitante
                and ticket["descricao"] == descricao
                and ticket["profissao"] == profissao
            ):
                ticket["count"] += 1
                duplicate_found = True
                break

    # Só adiciona novo ticket se não for duplicata
    if not duplicate_found:
        id_num = len(old_file) + 1
        old_file[id_num] = {
            "titulo": titulo,
            "solicitante": solicitante,
            "profissao": profissao,
            "setor": setor,
            "descricao": descricao,
            "solucao": solucao,
            "data": f"{cd.data_atual()[0]}-{cd.data_atual()[1]}-{cd.data_atual()[2]}",
            "count": 1,
        }

    # Salva em ambos os casos
    with open(file_path, "w") as jf:
        json.dump(old_file, jf, indent=2)

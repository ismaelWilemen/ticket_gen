import os
import json
from config_path import BASE_PATH


def load_tickets():
    root_folder = os.path.join(BASE_PATH, "tickets")

    if not os.path.exists(root_folder):
        return {}

    todos_tickets = {}
    contador = 1

    for ano in os.listdir(root_folder):
        caminho_ano = os.path.join(root_folder, ano)

        for mes in os.listdir(caminho_ano):
            caminho_mes = os.path.join(caminho_ano, mes)

            for arquivo in os.listdir(caminho_mes):
                caminho_arquivo = os.path.join(caminho_mes, arquivo)

                with open(caminho_arquivo, "r") as f:
                    conteudo = f.read().strip()

                    if conteudo:
                        tickets = json.loads(conteudo)

                        for t in tickets.values():
                            todos_tickets[str(contador)] = t
                            contador += 1

    return todos_tickets

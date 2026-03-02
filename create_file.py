import os
import current_date as cd
from config_path import BASE_PATH


def create_file():
    root_folder = os.path.join(BASE_PATH, "tickets")

    year = str(cd.data_atual()[2])
    month = str(cd.data_atual()[1])
    day = str(cd.data_atual()[0])

    full_path = os.path.join(root_folder, year, month)
    file_path = os.path.join(full_path, f"dia_{day}.json")

    # Cria todas as pastas necessárias sem erro se já existirem
    os.makedirs(full_path, exist_ok=True)

    # Cria o arquivo se não existir
    if not os.path.isfile(file_path):
        with open(file_path, "w") as f:
            f.write("{}")

    return file_path

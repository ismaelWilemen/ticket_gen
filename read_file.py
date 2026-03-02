import os
import current_date as cd
from config_path import BASE_PATH


def read_file(
    date=cd.data_atual()[0],
    month=cd.data_atual()[1],
    year=cd.data_atual()[2],
):
    ROOT_FOLDER = os.path.join(BASE_PATH, "tickets")
    file_name = f"dia_{date}.json"

    full_path = os.path.join(ROOT_FOLDER, str(year), str(month), file_name)

    return full_path, file_name

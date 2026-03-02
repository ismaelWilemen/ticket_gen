import read_file as rf
import os
import json


def relatorio_gen():
    file_path, file_name = rf.read_file()

    if not os.path.exists(file_path):
        return 0

    with open(file_path, "r") as jf:
        content = jf.read().strip()

        if not content:
            return 0

        tickets = json.loads(content)

    ticket_count = 0
    for ticket in tickets.values():
        ticket_count += ticket["count"]

    return ticket_count

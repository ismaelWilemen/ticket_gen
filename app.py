from flask import Flask, render_template, request
import save_file as sf
import current_date as cd
import relatorio_gen as rg
import create_file as cf
import load_tickets as lt
import socket
import webbrowser
import threading

app = Flask(__name__)


# ==============================================================
#                        Página principal
# ==============================================================
@app.get("/")
def index():
    return render_template(
        "index.html",
        pagina="Home",
        historico_tickets="/historico",
        registro_ticket="/registro",
        template_exp="/relatorio",
    )


# ==============================================================
#                 Página de registro dos tickets
# ==============================================================
@app.route("/registro", methods=["GET", "POST"])
def registro():
    if request.method == "POST":
        sf.save_file(
            request.form["titulo"],
            request.form["solicitante"],
            request.form["profissao"],
            request.form["setor"],
            request.form["descricao"],
            request.form["solucao"],
        )

    return render_template(
        "registro.html",
        pagina="Registro",
    )


# ==============================================================
#                       Página de histórico
# ==============================================================
@app.route("/historico", methods=["GET", "POST"])
def historico():
    cf.create_file()

    if request.method == "POST":
        sf.save_file(
            request.form["titulo"],
            request.form["solicitante"],
            request.form["profissao"],
            request.form["setor"],
            request.form["descricao"],
            request.form["solucao"],
        )

    tickets = lt.load_tickets()

    if not tickets:
        return render_template(
            "historico.html",
            pagina="Histórico",
            ticket_jf=None,
            current_date=f"{cd.data_atual()[2]}-{cd.data_atual()[3]}-{cd.data_atual()[0]}",
        )

    profissao = {}
    setor = {}
    solicitante = {}

    for id_num in tickets:
        profissao[tickets[id_num]["profissao"]] = ""
        solicitante[tickets[id_num]["solicitante"]] = ""
        setor[tickets[id_num]["setor"]] = ""

    return render_template(
        "historico.html",
        pagina="Histórico",
        ticket_jf=tickets,
        profissao=profissao,
        solicitante=solicitante,
        setor=setor,
        current_date=f"{cd.data_atual()[2]}-{cd.data_atual()[3]}-{cd.data_atual()[0]}",
    )


# ==============================================================
#                       Página de relatório
# ==============================================================
@app.route("/relatorio", methods=["GET", "POST"])
def relatorio():
    if request.method == "POST":
        chamados_abertos_hoje = rg.relatorio_gen()

        # Radios
        chamado_pendente = request.form.get("chamado-pendente", "Não")
        chamado_pendente_infra = request.form.get("chamado-pendente-infra", "Não")
        chamados_infra = request.form.get("chamados-infra", "Não")

        # Quantidades
        try:
            quantidade_chamados_pendentes = int(
                request.form.get("numero-chamado-pendente", 0) or 0
            )
        except ValueError:
            quantidade_chamados_pendentes = 0

        try:
            quantidade_chamados_infra = int(
                request.form.get("quantidade-chamado-infra", 0) or 0
            )
        except ValueError:
            quantidade_chamados_infra = 0

        try:
            quantidade_chamados_pendentes_infra = int(
                request.form.get("quantidade-chamado-pendente-infra", 0) or 0
            )
        except ValueError:
            quantidade_chamados_pendentes_infra = 0

        # Cálculos
        chamados_resolvidos = (
            chamados_abertos_hoje - quantidade_chamados_pendentes
            if chamado_pendente == "sim"
            else chamados_abertos_hoje
        )
        chamados_resolvidos_infra = (
            quantidade_chamados_infra - quantidade_chamados_pendentes_infra
            if chamado_pendente_infra == "sim"
            else quantidade_chamados_infra
        )

        return render_template(
            "relatorio-gerado.html",
            pagina="Relatório gerado",
            total_chamados=chamados_abertos_hoje,
            chamados_resolvidos=chamados_resolvidos,
            chamados_pendentes=quantidade_chamados_pendentes,
            chamados_pendentes_3dias=request.form.get("titulo-chamado-3dias", 0),
            total_chamados_infra=(
                quantidade_chamados_infra if chamados_infra == "sim" else 0
            ),
            chamados_resolvidos_infra=(
                chamados_resolvidos_infra if chamados_infra == "sim" else 0
            ),
            chamados_pendentes_infra=quantidade_chamados_pendentes_infra,
            chamados_pendentes_3dias_infra=request.form.get(
                "quantidade-chamado-infra-3dias", 0
            ),
            projetos=request.form.get("titulo-projeto", "Nenhum"),
        )
    else:
        return render_template(
            "relatorio.html",
            pagina="Relatório",
        )


# ==============================================================
#                       Execução do webapp
# ==============================================================


def open_browser():
    webbrowser.open("http://127.0.0.1:5000")


if __name__ == "__main__":
    threading.Timer(1.5, open_browser).start()
    app.run(host="127.0.0.1", port=5000)

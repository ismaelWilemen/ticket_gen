from datetime import date as dt
import locale


def data_atual():
    locale.setlocale(locale.LC_ALL, "pt_BR.UTF-8")
    data = dt.today().strftime("%d")
    mes_extenso = dt.today().strftime("%B")
    ano = dt.today().strftime("%Y")
    mes = dt.today().strftime("%m")

    return data, mes_extenso, ano, mes

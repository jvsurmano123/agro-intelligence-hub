import requests
from bs4 import BeautifulSoup

def probe_cepea(url):
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    r = requests.get(url, headers=headers)
    if r.status_code != 200:
        return f"Error: {r.status_code}"
    
    soup = BeautifulSoup(r.text, 'html.parser')
    table = soup.find('table', {'id': 'imagenet-indicador-1'})
    if table:
        return table.text[:1000]
    return "Table not found"

if __name__ == "__main__":
    urls = [
        "https://www.cepea.esalq.usp.br/br/indicador/boi-gordo.aspx",
        "https://www.cepea.esalq.usp.br/br/indicador/soja.aspx",
        "https://www.cepea.esalq.usp.br/br/indicador/milho.aspx"
    ]
    for url in urls:
        print(f"--- {url} ---")
        print(probe_cepea(url))

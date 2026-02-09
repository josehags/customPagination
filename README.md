# customPagination - Componente Customizado Salesforce (LWC)

Componente Lightning Web Component (LWC) reutilizavel que implementa paginacao completa com navegacao por paginas, reticencias inteligentes, seletor de registros por pagina e exibicao do intervalo de registros atual.

## Preview

```
 1 - 20 de 150       ◀  1  2  [3]  4  ...  8  ▶       Registros por pagina: [20▾]
```

## Funcionalidades

- Navegacao por paginas com botoes anterior/proximo
- Numeros de pagina clicaveis com reticencias inteligentes (...)
- Destaque visual da pagina atual
- Exibicao "X - Y de Z" com contagem de registros
- Seletor de registros por pagina (5, 20, 50, 100)
- Desabilita botoes automaticamente na primeira/ultima pagina
- Layout responsivo com SLDS Grid (centralizado em mobile)

## Instalacao

Copie a pasta `customPagination` para dentro do seu projeto Salesforce:

```
force-app/main/default/lwc/customPagination/
```

## Uso

### Exemplo basico

```html
<c-custom-pagination
  total-records={totalRecords}
  page-size="20"
  pagenumber="1"
  onpagechange={handlePageChange}
></c-custom-pagination>
```

```javascript
totalRecords = 150;

handlePageChange(event) {
  const { pageSize, pagenumber } = event.detail;
  console.log('Pagina:', pagenumber);
  console.log('Registros por pagina:', pageSize);
  // Recarregar dados com os novos parametros
}
```

## Propriedades (API)

| Propriedade     | Tipo   | Padrao | Descricao                       |
|----------------|--------|--------|---------------------------------|
| `totalRecords` | Number | `0`    | Total de registros              |
| `pageSize`     | Number | `20`   | Registros por pagina            |
| `pagenumber`   | Number | `1`    | Pagina atual                    |

## Eventos

| Evento       | Detail                       | Descricao                              |
|-------------|------------------------------|----------------------------------------|
| `pagechange`| `{ pageSize, pagenumber }`   | Disparado ao mudar pagina ou page size |

## Estrutura do Componente

```
customPagination/
  customPagination.html          # Template com navegacao e seletor
  customPagination.js            # Logica de paginacao e reticencias
  customPagination.css           # Estilos responsivos
  customPagination.js-meta.xml   # Configuracao de metadata
```

## Licenca

MIT

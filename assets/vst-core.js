/* VST · funções comuns de leitura da planilha (usadas pelo painel e pela TV) */

function cellVal(row, idx){
  const c = row.c && row.c[idx];
  return c ? c.v : null;
}

function cellStr(row, idx){
  const v = cellVal(row, idx);
  return (v === null || v === undefined) ? '' : String(v).trim();
}

function parseGvizDate(row, idx){
  const v = cellVal(row, idx);
  if (typeof v !== 'string') return null;
  const m = v.match(/Date\((\d+),(\d+),(\d+)/);
  if (!m) return null;
  return new Date(+m[1], +m[2], +m[3]);
}

function parseCSV(texto){
  const linhas = [];
  let linhaAtual = [];
  let campo = '';
  let dentroAspas = false;
  for (let i = 0; i < texto.length; i++){
    const c = texto[i];
    if (dentroAspas){
      if (c === '"'){
        if (texto[i + 1] === '"'){ campo += '"'; i++; }
        else dentroAspas = false;
      } else {
        campo += c;
      }
    } else {
      if (c === '"'){
        dentroAspas = true;
      } else if (c === ','){
        linhaAtual.push(campo); campo = '';
      } else if (c === '\r'){
        // ignora, o \n do CRLF trata a quebra de linha
      } else if (c === '\n'){
        linhaAtual.push(campo); linhas.push(linhaAtual); linhaAtual = []; campo = '';
      } else {
        campo += c;
      }
    }
  }
  if (campo !== '' || linhaAtual.length > 0){ linhaAtual.push(campo); linhas.push(linhaAtual); }
  return linhas;
}

function cellNum(row, idx){
  const v = cellVal(row, idx);
  if (typeof v === 'number') return v;
  if (v === null || v === undefined) return 0;
  let s = String(v).trim();
  if (s === '') return 0;
  const eraPercentual = s.endsWith('%');
  if (eraPercentual) s = s.slice(0, -1).trim();
  s = s.replace(/^R\$\s*/, ''); // tira prefixo de moeda, se tiver
  if (s.includes(',') && s.includes('.')){
    s = s.replace(/\./g, '').replace(',', '.'); // formato BR: "1.080,00"
  } else if (s.includes(',')){
    s = s.replace(',', '.');
  }
  const n = parseFloat(s);
  if (isNaN(n)) return 0;
  return eraPercentual ? n / 100 : n;
}

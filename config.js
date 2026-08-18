// Único arquivo que você mexe pra cada campanha / afiliado.
window.LP_CONFIG = {
  // Link do bilhete / casa (o que NÃO vai direto no tráfego)
  destino: 'https://link.arenaaffiliates.com.br/N2VX66U',

  // Odd em destaque no card. Deixe '' pra esconder a caixinha.
  odd: '12.40',

  // Texto do botão
  textoBotao: 'Abrir bilhete agora',

  // Título (aceita HTML; use <span class="hl">...</span> pra destacar em verde)
  titulo: 'Seu bilhete com <span class="hl">odd fora da curva</span> está sendo liberado',

  // Duração da animação de loading (ms)
  duracaoMs: 2600,

  // Abrir a casa em nova aba (false = mesma aba, melhor pra mobile)
  novaAba: false,

  // Repassar utm_*, fbclid, etc. da URL da LP pro link da casa
  repassarParametros: true,

  // Redirecionar sozinho depois de liberar (sem esperar o clique)
  redirecionarSozinho: false,
  redirecionarAposMs: 1500
};

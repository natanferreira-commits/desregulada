# LP Odd Desregulada

Página-ponte pra tráfego pago: em vez de mandar o clique direto pro link da casa, o anúncio aponta pra cá.
A página mostra o texto em destaque, roda um loading rápido e "libera" o botão que leva pro bilhete.

HTML/CSS/JS puro — sem build, sem dependência. Deploy direto na Vercel (Framework Preset: **Other**).

## Arquivos

- `index.html` — a página inteira (markup + estilo + animação)
- `config.js` — **o único arquivo que você edita** por campanha

## Como configurar

Abra `config.js` e troque:

```js
destino: 'https://link-do-bilhete-aqui',
odd: '12.40',
```

Outras opções:

| Campo | O que faz |
|---|---|
| `titulo` | Headline (aceita HTML; `<span class="hl">` deixa o trecho verde) |
| `textoBotao` | Texto do CTA |
| `duracaoMs` | Tempo do loading (padrão 2600ms) |
| `novaAba` | `true` abre a casa em nova aba |
| `repassarParametros` | Repassa `utm_*`, `fbclid` etc. da LP pro link da casa |
| `redirecionarSozinho` | Redireciona sem esperar o clique (bom pra testar) |

## Um link por afiliado sem duplicar a página

Dá pra sobrescrever o destino pela URL:

```
https://sualp.vercel.app/?link=https%3A%2F%2Flink-do-afiliado
```

(o valor precisa vir URL-encoded)

## Deploy

```bash
vercel --prod
```

Ou conecte o repo na Vercel — como é estático, sobe sem configuração.

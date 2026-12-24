# Como postar

1. Coloque a foto na pasta `fotos`. Use nome simples, sem espaço nem acento: `lisboa-01.jpg`. Tamanho sugerido: 2400 px no lado maior.
2. Clique em Add file > Create new file e digite `_posts/AAAA-MM-DD-nome-do-post.md` no campo do nome. A barra cria a pasta `_posts` na primeira vez. Post com data futura só aparece se o site for gerado de novo depois dessa data.
3. Cole o modelo abaixo, troque os dados e salve (Commit changes). O site atualiza sozinho em alguns minutos.

## Uma foto grande e texto

```
---
title: "Título do post"
foto: lisboa-01.jpg
descricao: "O que aparece na foto"
lugar: Lisboa
---
Escreva aqui.
```

Foto em pé: acrescente a linha `vertical: true`. Só texto: apague a linha `foto`.
Muitas fotos: use `linhas`, com uma lista por fileira, como em `_posts/2026-03-12-as-flores-de-cerejeira.md`.
Várias fotos lado a lado: no lugar de `foto`, use `fotos: [a.jpg, b.jpg, c.jpg]`.
Para pôr o post em um ou mais álbuns, acrescente `albuns: [marco-2026, kyoto-2026]`. As fotos do post entram sozinhas em cada álbum.

## Álbum

Crie `_albuns/nome-do-album.md`, copiando `_albuns/kyoto-2026.md`, e troque o título e a data. Para um álbum com fotos escolhidas uma a uma, use `modelos/album-exemplo.md`.

## Qualidade original

A página usa a foto da pasta `fotos`. Se houver um arquivo com o mesmo nome em `fotos/originais`, ele abre em tela cheia. Limite de 25 MB por arquivo no envio pelo navegador. Tire a localização da foto antes de enviar: o repositório é público.

Mantenha as aspas no título e na descrição: sem elas, dois-pontos no texto quebram a página.
O nome do site e a frase de abertura ficam em `_config.yml`.

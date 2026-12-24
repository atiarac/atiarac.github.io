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
Várias fotos lado a lado: no lugar de `foto`, use `fotos: [a.jpg, b.jpg, c.jpg]`.
Para ligar a um álbum, acrescente `album: nome-do-arquivo-do-album`.

## Álbum

Crie `_albuns/nome-do-album.md`, copiando o conteúdo de `modelos/album-exemplo.md`.

Mantenha as aspas no título e na descrição: sem elas, dois-pontos no texto quebram a página.
O nome do site e a frase de abertura ficam em `_config.yml`. O texto "Sobre" fica em `sobre.md`.

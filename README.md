# access-control-types

## Restrição financeira do cartão

O estado financeiro acompanha o cartão no feed de status. `blocked` e
`blocked_reason` informam a restrição ao leitor. `blocked_at` usa UTC e
`block_version` identifica a versão do estado no IMS. A versão zero representa
um cartão sem histórico de restrição. O campo `access_assignment` identifica
o vínculo atual do QR. Na troca de titular, o novo vínculo pode começar na versão zero. `blockedQty` conta os cartões bloqueados
da data independentemente das utilizações.

Uma leitura válida pode informar o estado observado (`blocked_at_read`),
o vínculo observado (`access_assignment`), a confirmação do operador
(`access_override`), a versão e o horário da última
sincronização (`last_sync_at`). Todos esses campos são opcionais. A ausência
de metadados significa que o leitor não informou esse estado.

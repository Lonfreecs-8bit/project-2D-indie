<!-- Fichier fabriqué par tools/scenario.mjs à partir de donnees/. Ne pas modifier ici. -->
# Choix et conséquences

Un test vérifie que chaque drapeau posé est lu plus tard.

| Soir | Choix | Réponses | Relu dans |
|---|---|---|---|
| Prologue | `accord` | « J’arrange les phrases. » / « Je traduis, c’est tout. » | s3-bureau |
| Soir 1 | `suzanneSait` | « Qu’elle a pris des gens. » / « Je ne sais pas encore. » | s2-loge |
| Soir 1 | `pv` Que dicte Maud ? | « J’ai pris des gens. » / « Un mot est douteux. » / « Rien de clair ce soir. » | s1-chambre, s2-chambre, s5-lecture |
| Soir 2 | `piece` Que faire de la pièce 412 ? | La prendre / La recopier / La laisser | s2-chambre, s3-bureau, s3-barriere, s5-lecture, preuve devant la foule |
| Soir 3 | `theorie` Qui parle ? | Elle délire / Elle se souvient / Ce n’est pas elle | s3-chambre |
| Soir 3 | `basile` Elle est penchée derrière eux. | « J’ai sept ans. Mes genoux sont vieux. » / « Rien d’utile pour vous. » | s3-parler, s4-basile, s4-elle, s5-quai |
| Soir 3 | `excuse` | « J’ai menti à Basile. » / « Je le corrigerai demain. » | s4-elle |
| Soir 4 | `m7` À qui remettre « Il y a quelqu’un ? » | Aux enfants / Au maire, sous sa porte / À personne | s5-lecture, présence des enfants |
| Soir 4 | `m1` « J’ai sept ans et j’ai perdu ma botte. » | Dire que Lise pense à elle / Le dire mot pour mot / Ne rien dire | s5-loge, présence de Suzanne |
| Soir 4 | `m2` « Tu peux éteindre la lumière, maman. Je sais que tu es là. » | Dire que Lise sait qu’elle est là / Le dire mot pour mot / Ne rien dire | s5-loge, s5-phrase, présence de Suzanne |
| Soir 4 | `m3` « Ne m’attends pas. » | Dire qu’il pense à elle / Le dire mot pour mot / Ne rien dire | présence d’Hélène |
| Soir 4 | `m4` « Tu as lâché ma main. » | Dire qu’elle ne lui en veut pas / Le dire mot pour mot / Ne rien dire | présence de Paul |
| Soir 4 | `m5` « La troisième pile cédera la première. » | Dire que son père pense au pont / Le dire mot pour mot / Ne rien dire | s5-quai, e-pont, présence de Basile comme témoin |
| Soir 4 | `m6` « Je n’ai pas oublié tes douze francs. » | Dire qu’Anselme le salue / Le dire mot pour mot / Ne rien dire | présence de Pons |
| Soir 4 | `m8` « C’est moi qui me suis trompée. Ne répare pas ma phrase, dis la tienne. » | Le recopier tel quel / Écrire : « Fais de ton mieux. » / Arracher la page | e-place, fin cachée |
| Soir 5 | `loisel` Il replie la feuille. Il attend. | L’accuser devant tous / Lui parler seul / Se taire | preuve devant la foule |
| Soir 5 | `voix` Maud se tourne vers le quai. | Traduire / Ne rien dire | calcul de la fin |

## Qui vient sur le quai

| Messages | Présents |
|---|---|
| Tout juste | 5 : suzanne, helene, basile, pons, enfants |
| Tout adouci | 4 : suzanne, paul, basile, pons |
| Tout gardé | 0 : personne |

Paul ne vient que si le message est adouci. Hélène et les enfants ne viennent que si on dit juste. Il n’y a donc pas de réponse parfaite.

## Les quatre fins

| Fin | Condition |
|---|---|
| Le bac | Phrase juste, avec cinq destinataires ou une preuve |
| Celle qui prend | Phrase juste, sans l’un ni l’autre |
| Procès-verbal conforme | Phrase fausse, ou silence |
| Sans interprète | Les huit messages justes, puis le silence |

**Preuve :** la pièce 412 prise, si Maud la montre en accusant Loisel ; ou laissée, si Maud parle seule à Loisel, qui avoue ; ou copiée, si elle l’accuse devant au moins trois destinataires.

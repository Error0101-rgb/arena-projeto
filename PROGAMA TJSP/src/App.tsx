import { FormEvent, useEffect, useMemo, useState } from "react";

type User = {
  usuario: string;
  senha: string;
};

type Block = {
  id: "bloco-1" | "bloco-2" | "bloco-3";
  titulo: string;
  subtitulo: string;
};

type ThemeQuestion = {
  id: string;
  enunciado: string;
  alternativas: Array<{ letra: "A" | "B" | "C" | "D" | "E"; texto: string }>;
  correta: "A" | "B" | "C" | "D" | "E";
  comentario: string;
};

type ThemeArticle = {
  artigo: string;
  leiSeca: string;
  interpretacaoExemplo: string;
  link?: string;
};

type ThemeContent = {
  id: string;
  titulo: string;
  oQueE: string;
  secao2Titulo?: string;
  diaADia: string[];
  exemploTexto: string;
  exemploCompreensao: string;
  exemploInterpretacao: string;
  textoBaseQuestoes: string;
  questoes: ThemeQuestion[];
  gabaritoComentado: string[];
  artigosTema?: ThemeArticle[];
};

type AppView = "home" | "simulado" | "redacao";

type BlockSubgroup = {
  id: string;
  titulo: string;
  descricao?: string;
  themeIds: string[];
};

const INITIAL_USERS: User[] = [
  { usuario: "Lais Hackmam", senha: "Princesa0102" },
  { usuario: "Leonardo Sullivan", senha: "18091984" },
];

const RECOVERY_ANSWER = "01/02/2025";

const BLOCKS: Block[] = [
  { id: "bloco-1", titulo: "Bloco I: Lingua Portuguesa", subtitulo: "Estrutura de bloco restaurada (ainda sem conteudo)." },
  { id: "bloco-2", titulo: "Bloco II: Conhecimentos em Direito", subtitulo: "Estrutura de bloco restaurada (ainda sem conteudo)." },
  { id: "bloco-3", titulo: "Bloco III: Conhecimentos Gerais", subtitulo: "Estrutura de bloco restaurada (ainda sem conteudo)." },
];

const THEME_LEITURA_INTERPRETACAO: ThemeContent = {
  id: "lp-leitura-interpretacao",
  titulo: "Leitura e Interpretacao de Textos",
  secao2Titulo: "2) Aplicacoes do tema",
  oQueE:
    "Para concurso, nao basta apenas ler o que esta escrito. A Vunesp costuma separar compreensao (o que esta explicito) e interpretacao (o que esta implicito e pode ser inferido). Compreensao e identificar a informacao literal do texto. Interpretacao e chegar a conclusoes sustentadas por pistas textuais.",
  diaADia: [
    "Diferenciar informacao explicita de inferencia valida sem extrapolar o texto.",
    "Identificar tese central, argumentos e efeito de conectivos na progressao das ideias.",
    "Reconhecer ponto de vista do autor e marcas linguisticas que sustentam a interpretacao.",
    "Resolver questoes de sentido com base no texto, evitando respostas por opiniao pessoal.",
  ],
  exemploTexto: "A tecnologia aproximou quem estava longe, mas, ironicamente, distanciou quem esta na mesma mesa de jantar.",
  exemploCompreensao: "Compreensao: segundo o texto, a tecnologia aproximou quem estava longe.",
  exemploInterpretacao:
    "Interpretacao: a critica do autor e que o uso excessivo da tecnologia pode prejudicar relacoes presenciais.",
  textoBaseQuestoes:
    "A educacao e o maior investimento que um pais pode fazer, mas os resultados nao surgem na velocidade dos cliques de um celular. E um plantio de decadas para uma colheita de geracoes.",
  questoes: [
    {
      id: "q1",
      enunciado:
        'No trecho "os resultados nao surgem na velocidade dos cliques", o autor sugere que:',
      alternativas: [
        { letra: "A", texto: "A tecnologia e inimiga da educacao formal." },
        { letra: "B", texto: "A educacao exige paciencia e tempo para dar frutos." },
        { letra: "C", texto: "O sistema educacional e ultrapassado e lento." },
        { letra: "D", texto: "Clicar em links e mais importante que estudar." },
        { letra: "E", texto: "Os jovens nao possuem foco para o aprendizado." },
      ],
      correta: "B",
      comentario: "A comparacao com cliques destaca contraste entre imediatismo digital e maturacao lenta da educacao.",
    },
    {
      id: "q2",
      enunciado: 'A expressao "colheita de geracoes" reforca a ideia de que a educacao:',
      alternativas: [
        { letra: "A", texto: "Tem efeitos imediatos na economia." },
        { letra: "B", texto: "Deve ser focada apenas no setor agricola." },
        { letra: "C", texto: "Beneficia a sociedade a longo prazo." },
        { letra: "D", texto: "E um processo que termina rapidamente." },
        { letra: "E", texto: "Depende exclusivamente da vontade dos alunos." },
      ],
      correta: "C",
      comentario: "A palavra geracoes projeta resultado continuo e de longo prazo, nao imediato.",
    },
    {
      id: "q3",
      enunciado: 'Assinale a alternativa em que a palavra substitui "ironicamente" sem alterar o sentido:',
      alternativas: [
        { letra: "A", texto: "Certamente." },
        { letra: "B", texto: "Felizmente." },
        { letra: "C", texto: "Contraditoriamente." },
        { letra: "D", texto: "Justamente." },
        { letra: "E", texto: "Provavelmente." },
      ],
      correta: "C",
      comentario: "No contexto, ironia aponta contraste ou contradicao entre aproximar longe e afastar perto.",
    },
    {
      id: "q4",
      enunciado: 'Na frase "E um plantio de decadas...", o termo destacado indica:',
      alternativas: [
        { letra: "A", texto: "Uma causa." },
        { letra: "B", texto: "Uma consequencia." },
        { letra: "C", texto: "Um tempo de duracao." },
        { letra: "D", texto: "Um modo de execucao." },
        { letra: "E", texto: "Uma condicao." },
      ],
      correta: "C",
      comentario: "Decadas marca extensao temporal do processo educativo.",
    },
    {
      id: "q5",
      enunciado: "O objetivo principal de textos opinativos em avaliacao de lingua costuma ser:",
      alternativas: [
        { letra: "A", texto: "Narrar uma aventura ficticia." },
        { letra: "B", texto: "Ensinar o passo a passo de uma receita." },
        { letra: "C", texto: "Defender um ponto de vista sobre tema social." },
        { letra: "D", texto: "Apresentar dados puramente matematicos." },
        { letra: "E", texto: "Listar leis em ordem alfabetica." },
      ],
      correta: "C",
      comentario: "A tipologia argumentativa busca persuadir por tese e argumentos.",
    },
  ],
  gabaritoComentado: [
    "B - A educacao exige paciencia e tempo para maturar resultados.",
    "C - Colheita de geracoes indica beneficio social de longo prazo.",
    "C - Ironia no contexto aproxima-se de contradicao.",
    "C - Decadas expressa duracao temporal.",
    "C - Texto opinativo defende ponto de vista sobre tema social.",
  ],
};

const THEME_ORTOGRAFIA_OFICIAL: ThemeContent = {
  id: "lp-ortografia-oficial",
  titulo: "Ortografia Oficial",
  secao2Titulo: "2) Aplicacoes do tema",
  oQueE:
    "Ortografia Oficial e o conjunto de regras que define como as palavras devem ser escritas, conforme o Acordo Ortografico da Lingua Portuguesa. Para o concurso, envolve tres pilares: grafia das palavras (S, SS, C, C cedilha, X, CH, G, J), acentuacao grafica e emprego do hifen.",
  diaADia: [
    "A ortografia garante credibilidade e padrao tecnico em documentos publicos.",
    "A Vunesp usa ortografia para testar atencao: troca letras visualmente parecidas e explora homonimos no meio de textos longos.",
    "Erros ortograficos em contexto juridico prejudicam clareza e podem comprometer a comunicacao formal.",
  ],
  exemploTexto:
    "A fim de concluir a ata da sessao, a equipe agiu com discricao e revisou os porques antes da publicacao.",
  exemploCompreensao:
    "Compreensao: o texto mostra finalidade (a fim de), contexto de reuniao (sessao) e postura reservada (discricao).",
  exemploInterpretacao:
    "Interpretacao: o autor destaca que ortografia correta, em rotina judicial, e requisito de qualidade tecnica e nao detalhe estetico.",
  textoBaseQuestoes:
    "Para o TJSP, a ortografia oficial e ferramenta de precisao. Em provas da Vunesp, palavras de grafia proxima e homonimas sao usadas para testar atencao ao sentido no contexto e dominio da norma-padrao.",
  questoes: [
    {
      id: "ort-q1",
      enunciado: "Assinale a alternativa em que todas as palavras estao grafadas corretamente:",
      alternativas: [
        { letra: "A", texto: "O escrivao agiu com muita descricao durante a audiencia." },
        { letra: "B", texto: "E necessario fazer a retencao de expessas quantias em dinheiro." },
        { letra: "C", texto: "A paralizacao do judiciario prejudicou o andamento dos processos." },
        { letra: "D", texto: "O reu demonstrou hesitacao ao responder ao juiz." },
        { letra: "E", texto: "A acessoria do magistrado confirmou o horario da sessao." },
      ],
      correta: "D",
      comentario: "As demais contem erros classicos: discricao x descricao, expressas, paralisacao e assessoria.",
    },
    {
      id: "ort-q2",
      enunciado:
        'Preencha as lacunas: "O funcionario agiu com ______, pois nao quis ______ a autoridade do seu superior, embora houvesse uma ______ de opinioes."',
      alternativas: [
        { letra: "A", texto: "discricao - desrespeitar - divergencia" },
        { letra: "B", texto: "descricao - desreipeitar - diverjencia" },
        { letra: "C", texto: "discrisao - desrespeitar - divergencia" },
        { letra: "D", texto: "discricao - dezrespeitar - diverjencia" },
        { letra: "E", texto: "descricao - desreipeitar - divergencia" },
      ],
      correta: "A",
      comentario: "Discricao (reserva), desrespeitar (com S) e divergencia (com G).",
    },
    {
      id: "ort-q3",
      enunciado: "Assinale a alternativa que apresenta erro de ortografia:",
      alternativas: [
        { letra: "A", texto: "Analisar os autos e funcao do servidor." },
        { letra: "B", texto: "A pesquisa de jurisprudencia foi realizada com exito." },
        { letra: "C", texto: "O advogado requereu o previlegio de falar por ultimo." },
        { letra: "D", texto: "O juiz agiu com cautela e sensatez." },
        { letra: "E", texto: "Nao houve excecao a regra estabelecida no edital." },
      ],
      correta: "C",
      comentario: "O correto e privilegio. Erro recorrente em prova.",
    },
    {
      id: "ort-q4",
      enunciado: "Quanto ao uso dos porques, assinale a correta:",
      alternativas: [
        { letra: "A", texto: "Voce nao entregou o relatorio por que?" },
        { letra: "B", texto: "Nao sei o porque de tanta confusao no tribunal." },
        { letra: "C", texto: "Ele faltou porque estava doente?" },
        { letra: "D", texto: "Estudo por que quero ser aprovado." },
        { letra: "E", texto: "O caminho porque passei era perigoso." },
      ],
      correta: "B",
      comentario: 'Em "o porque", ha artigo + substantivo. Nas demais, o emprego esta inadequado ao contexto.',
    },
    {
      id: "ort-q5",
      enunciado:
        'Assinale a alternativa que preenche corretamente a frase: "O documento foi guardado na ______ de arquivos, apos a ______ de posse dos novos concursados."',
      alternativas: [
        { letra: "A", texto: "secao - sessao" },
        { letra: "B", texto: "sessao - secao" },
        { letra: "C", texto: "cessao - sessao" },
        { letra: "D", texto: "secao - cessao" },
        { letra: "E", texto: "sessao - cessao" },
      ],
      correta: "A",
      comentario: "Secao = reparticao/divisao. Sessao = reuniao/periodo de atividade.",
    },
  ],
  gabaritoComentado: [
    "D - As outras alternativas trazem erros de grafia classicos cobrados pela Vunesp.",
    "A - Discricao, desrespeitar e divergencia sao as formas corretas.",
    "C - O correto e privilegio, com i apos pr.",
    'B - "o porque" funciona como substantivo (o motivo).',
    "A - Secao indica departamento; sessao indica reuniao/periodo.",
  ],
};

const THEME_ACENTUACAO_GRAFICA: ThemeContent = {
  id: "lp-acentuacao-grafica",
  titulo: "Acentuacao Grafica",
  secao2Titulo: "2) Aplicacoes do tema",
  oQueE:
    "Acentuacao grafica e o uso de sinais para indicar a silaba tonica e a pronuncia correta. No portugues, destacam-se acento agudo para sons abertos e circunflexo para sons fechados. A base da regra parte da tonicidade: oxitonas, paroxitonas e proparoxitonas.",
  diaADia: [
    "Uniformiza a leitura e evita ambiguidades de pronuncia e sentido.",
    "Na prova, funciona como criterio de atencao a detalhes: um acento pode alterar o valor da palavra no contexto.",
    "A Vunesp costuma cobrar regras basicas com foco no novo acordo ortografico.",
  ],
  exemploTexto: "No Poder Judiciario, um acordao bem redigido exige estrategia linguistica, clareza e precisao tecnica.",
  exemploCompreensao:
    "Compreensao: acordao e paroxitona terminada em ditongo nasal; alvara e oxitona terminada em a; todas as proparoxitonas sao acentuadas.",
  exemploInterpretacao:
    "Interpretacao: a acentuacao, em contexto de tribunal, nao e detalhe estetico; e criterio de padrao tecnico e confiabilidade documental.",
  textoBaseQuestoes:
    "Em provas da Vunesp, e comum a cobranca de classificacao da silaba tonica, aplicacao do novo acordo ortografico e diferencas de sentido provocadas por acento grafico em textos administrativos e juridicos.",
  questoes: [
    {
      id: "ace-q1",
      enunciado: "Assinale a alternativa em que todas as palavras estao acentuadas corretamente pela mesma regra:",
      alternativas: [
        { letra: "A", texto: "Cafe, Rape, Aliquota." },
        { letra: "B", texto: "Lapis, Forum, Carater." },
        { letra: "C", texto: "Relatorio, Juiz, Historia." },
        { letra: "D", texto: "Onibus, Proximo, Cafe." },
        { letra: "E", texto: "Juri, Item, Nivel." },
      ],
      correta: "B",
      comentario: "Lapis, Forum e Carater seguem o padrao de paroxitonas acentuadas.",
    },
    {
      id: "ace-q2",
      enunciado:
        'O substantivo "processo" nao e acentuado. Ja a palavra "acordao" recebe acento pois e uma:',
      alternativas: [
        { letra: "A", texto: "Oxitona terminada em o." },
        { letra: "B", texto: "Proparoxitona." },
        { letra: "C", texto: "Paroxitona terminada em ao/ao nasal." },
        { letra: "D", texto: "Monossilabo tonico." },
        { letra: "E", texto: "Paroxitona terminada em z." },
      ],
      correta: "C",
      comentario: "Acordao e paroxitona com terminacao nasal e segue regra de acentuacao correspondente.",
    },
    {
      id: "ace-q3",
      enunciado: "Assinale a alternativa que contem palavra que perdeu acento com o novo acordo ortografico:",
      alternativas: [
        { letra: "A", texto: "Heroi." },
        { letra: "B", texto: "Assembleia." },
        { letra: "C", texto: "Saude." },
        { letra: "D", texto: "Chapeu." },
        { letra: "E", texto: "Juri." },
      ],
      correta: "B",
      comentario: "Assembleia perdeu o acento do antigo ditongo aberto em paroxitona (assembleia).",
    },
    {
      id: "ace-q4",
      enunciado: "Indique o grupo em que as palavras sao acentuadas por serem proparoxitonas:",
      alternativas: [
        { letra: "A", texto: "Publico, Codigo, Indice." },
        { letra: "B", texto: "Tenis, Virus, Facil." },
        { letra: "C", texto: "Alguem, Tambem, Porem." },
        { letra: "D", texto: "Agua, Regua, Magoa." },
        { letra: "E", texto: "Juiz, Item, Forum." },
      ],
      correta: "A",
      comentario: "Todas as proparoxitonas sao acentuadas, regra mais estavel e recorrente em concurso.",
    },
    {
      id: "ace-q5",
      enunciado: "Assinale a alternativa correta quanto a acentuacao:",
      alternativas: [
        { letra: "A", texto: "Os juizes decidiram a causa rapidamente." },
        { letra: "B", texto: "O item do edital foi retificado." },
        { letra: "C", texto: "Ele detem o poder da decisao." },
        { letra: "D", texto: "A estrategia do advogado foi excelente." },
        { letra: "E", texto: "O relatorio foi entregue sem revisao ortografica." },
      ],
      correta: "A",
      comentario:
        "Juizes segue regra de hiato no plural (juizes/juiza). As demais alternativas trazem ocorrencias sem acento onde a norma exige, como detem (plural: detem/detem conforme pessoa) e estrategia.",
    },
  ],
  gabaritoComentado: [
    "B - Lapis, Forum e Carater seguem o mesmo eixo de acentuacao de paroxitonas.",
    "C - Acordao e tratado como paroxitona terminada em ditongo nasal, com acento grafico.",
    "B - Assembleia perdeu acento com o novo acordo ortografico.",
    "A - Publico, Codigo e Indice sao proparoxitonas e, por regra, sempre acentuadas.",
    "A - Juizes e a forma correta no contexto apresentado; item nao tem acento e estrategia exige acento.",
  ],
};

const THEME_PONTUACAO: ThemeContent = {
  id: "lp-pontuacao",
  titulo: "Pontuacao",
  secao2Titulo: "2) Aplicacoes do tema",
  oQueE:
    "Pontuacao funciona como sinais de transito do texto: indica pausas, entonacao e organizacao sintatica. Em linguagem de concurso, os sinais graficos estruturam a frase, evitam ambiguidades e ajudam a preservar o sentido pretendido pelo autor.",
  diaADia: [
    "Assinalar pausas e entonacao (exclamacao para surpresa, interrogacao para duvida).",
    "Separar termos que nao devem ficar juntos (como local e data, explicacoes e apostos).",
    "Eliminar ambiguidades para evitar frases com mais de um sentido.",
    "Dica de ouro Vunesp: nunca separar sujeito do verbo nem verbo do complemento essencial com virgula.",
  ],
  exemploTexto: "Nao coma o doce.",
  exemploCompreensao:
    "Compreensao: sem virgula, a frase e proibitiva. Com virgula (Nao, coma o doce), o sentido muda para permissao.",
  exemploInterpretacao:
    "Interpretacao: pontuacao nao e enfeite; pode alterar completamente o comando linguistico e o efeito pragmatico da frase.",
  textoBaseQuestoes:
    "A Vunesp cobra pontuacao em contexto: relacao entre pausas sintaticas, sentido e norma-padrao. Regra de ouro: nao se separa sujeito de verbo, nem verbo de complemento essencial por virgula.",
  questoes: [
    {
      id: "pont-q1",
      enunciado: "Assinale a alternativa em que a pontuacao esta correta, de acordo com a norma-padrao.",
      alternativas: [
        { letra: "A", texto: "Os alunos, leram todos os livros indicados pelo professor." },
        { letra: "B", texto: "Amanha, se nao chover, iremos ao parque." },
        { letra: "C", texto: "Maria comprou: pao, leite, queijo e presunto." },
        { letra: "D", texto: "O diretor da empresa, comunicou a decisao, ontem." },
        { letra: "E", texto: "Os autos, foram remetidos ao gabinete para analise." },
      ],
      correta: "B",
      comentario: "Em B, as virgulas isolam a oracao adverbial intercalada. As demais separam indevidamente sujeito e verbo ou usam pontuacao inadequada.",
    },
    {
      id: "pont-q2",
      enunciado:
        '"O cafe, bebida preferida dos brasileiros, teve alta no preco." As virgulas no trecho acima foram utilizadas para:',
      alternativas: [
        { letra: "A", texto: "Separar um termo deslocado." },
        { letra: "B", texto: "Isolar um aposto (termo explicativo)." },
        { letra: "C", texto: "Indicar a omissao de um verbo." },
        { letra: "D", texto: "Separar o sujeito do predicado." },
        { letra: "E", texto: "Marcar uma enumeracao obrigatoria." },
      ],
      correta: "B",
      comentario: "Bebida preferida dos brasileiros explica o nucleo cafe, funcionando como aposto explicativo isolado por virgulas.",
    },
    {
      id: "pont-q3",
      enunciado: "Assinale a alternativa em que a substituicao da virgula por dois-pontos mantem sentido e correcao.",
      alternativas: [
        { letra: "A", texto: "O dia estava lindo, as criancas brincavam." },
        { letra: "B", texto: "Estudei muito, mas nao passei." },
        { letra: "C", texto: "Ele comprou o necessario, arroz e feijao." },
        { letra: "D", texto: "Sai cedo, pois tinha compromisso." },
        { letra: "E", texto: "A audiencia terminou, e as partes sairam." },
      ],
      correta: "C",
      comentario: "Em C, os dois-pontos introduzem explicacao/especificacao de necessario: arroz e feijao.",
    },
    {
      id: "pont-q4",
      enunciado: "Marque a opcao em que a virgula e obrigatoria devido ao deslocamento de adjunto adverbial longo.",
      alternativas: [
        { letra: "A", texto: "Hoje, eu comi maca." },
        { letra: "B", texto: "Durante a madrugada silenciosa de inverno, os caes latiram muito." },
        { letra: "C", texto: "Eu, realmente, nao sei." },
        { letra: "D", texto: "Pedro, venha aqui agora!" },
        { letra: "E", texto: "As partes concordaram, e o juiz homologou." },
      ],
      correta: "B",
      comentario: "Adjunto adverbial inicial extenso pede virgula obrigatoria para marcar fronteira sintatica e facilitar a leitura.",
    },
    {
      id: "pont-q5",
      enunciado: 'Observe a frase "Nao coma o doce". Se adicionarmos virgula apos "Nao", o sentido muda para:',
      alternativas: [
        { letra: "A", texto: "Uma ordem para que a pessoa coma o doce." },
        { letra: "B", texto: "Uma duvida se a pessoa deve comer." },
        { letra: "C", texto: "Continua sendo uma proibicao, sem alteracao." },
        { letra: "D", texto: "Uma pergunta retorica." },
        { letra: "E", texto: "Uma descricao neutra de comportamento." },
      ],
      correta: "A",
      comentario: "A virgula reposiciona a negacao e altera o comando pragmatico: de proibicao para permissao/convite.",
    },
  ],
  gabaritoComentado: [
    "B - Correta isolacao da oracao intercalada, sem separar sujeito de verbo.",
    "B - As virgulas isolam aposto explicativo.",
    "C - Dois-pontos introduzem explicacao da ideia anterior.",
    "B - Adjunto adverbial longo deslocado exige virgula.",
    "A - A virgula altera o alcance da negacao e muda o sentido da frase.",
  ],
};

const THEME_CLASSES_PALAVRAS: ThemeContent = {
  id: "lp-classes-palavras",
  titulo: "Classes de palavras e seus empregos",
  secao2Titulo: "2) Aplicacoes do tema",
  oQueE:
    "As classes de palavras organizam o vocabulario em 10 grupos conforme funcao na frase. Elas se dividem em variaveis (substantivo, artigo, adjetivo, pronome, numeral e verbo) e invariaveis (adverbio, preposicao, conjuncao e interjeicao). O dominio desse tema permite identificar papel sintatico e sentido de cada termo no enunciado.",
  diaADia: [
    "Substantivo nomeia seres, objetos, lugares e ideias; artigo determina ou generaliza o substantivo.",
    "Adjetivo caracteriza o nome; pronome substitui ou acompanha o nome para evitar repeticao.",
    "Numeral expressa quantidade/ordem; verbo indica acao, estado ou fenomeno.",
    "Adverbio modifica verbo, adjetivo ou outro adverbio; preposicao relaciona termos; conjuncao liga oracoes; interjeicao expressa reacao.",
    "Atencao ao contexto: a mesma palavra pode mudar de classe conforme o uso na frase.",
  ],
  exemploTexto:
    "Joao passou no exame porque ele estudou bastante, mas continuou humilde apos o resultado.",
  exemploCompreensao:
    "Compreensao: 'ele' retoma Joao (pronome), 'porque' indica explicacao (conjuncao), 'bastante' intensifica a acao de estudar (adverbio).",
  exemploInterpretacao:
    "Interpretacao: a frase combina causa, resultado e contraste para mostrar que desempenho alto nao exclui postura equilibrada.",
  textoBaseQuestoes:
    "Imagine que a lingua e um conjunto de pecas: cada palavra exerce uma funcao. Em leitura atenta, identificar classe e emprego resolve ambiguidades e melhora a analise de sentido.",
  questoes: [
    {
      id: "cls-q1",
      enunciado: 'No trecho "Ele agiu de forma bastante prudente", a palavra "bastante" pertence a classe dos:',
      alternativas: [
        { letra: "A", texto: "Adjetivos." },
        { letra: "B", texto: "Substantivos." },
        { letra: "C", texto: "Adverbios." },
        { letra: "D", texto: "Pronomes." },
        { letra: "E", texto: "Verbos." },
      ],
      correta: "C",
      comentario: "'Bastante' intensifica o adjetivo 'prudente', exercendo funcao adverbial de intensidade.",
    },
    {
      id: "cls-q2",
      enunciado: "Assinale a alternativa em que a palavra destacada e um ADJETIVO:",
      alternativas: [
        { letra: "A", texto: "O andar dela era elegante." },
        { letra: "B", texto: "Os bons sempre vencem." },
        { letra: "C", texto: "Ele comprou um carro veloz." },
        { letra: "D", texto: "Ontem nao houve aula." },
        { letra: "E", texto: "Ninguem apareceu na festa." },
      ],
      correta: "C",
      comentario: "'Veloz' caracteriza o substantivo 'carro', portanto e adjetivo.",
    },
    {
      id: "cls-q3",
      enunciado: '"O candidato estava nervoso, porem manteve a calma." A palavra destacada indica:',
      alternativas: [
        { letra: "A", texto: "Conclusao." },
        { letra: "B", texto: "Adicao." },
        { letra: "C", texto: "Explicacao." },
        { letra: "D", texto: "Oposicao." },
        { letra: "E", texto: "Causa." },
      ],
      correta: "D",
      comentario: "'Porem' e conjuncao adversativa, marcando oposicao de ideias.",
    },
    {
      id: "cls-q4",
      enunciado: 'Na frase "Aquela menina e muito inteligente", as palavras destacadas sao, respectivamente:',
      alternativas: [
        { letra: "A", texto: "Pronome e Substantivo." },
        { letra: "B", texto: "Artigo e Adjetivo." },
        { letra: "C", texto: "Pronome e Adjetivo." },
        { letra: "D", texto: "Numeral e Substantivo." },
        { letra: "E", texto: "Adjetivo e Adverbio." },
      ],
      correta: "C",
      comentario: "'Aquela' e pronome demonstrativo; 'inteligente' qualifica o nome, logo e adjetivo.",
    },
    {
      id: "cls-q5",
      enunciado: 'Identifique a classe da palavra "muito" em: "Ele trabalha muito".',
      alternativas: [
        { letra: "A", texto: "Adjetivo." },
        { letra: "B", texto: "Adverbio." },
        { letra: "C", texto: "Substantivo." },
        { letra: "D", texto: "Preposicao." },
        { letra: "E", texto: "Conjuncao." },
      ],
      correta: "B",
      comentario: "Em 'trabalha muito', 'muito' intensifica o verbo e atua como adverbio.",
    },
  ],
  gabaritoComentado: [
    "C - Modifica o adjetivo 'prudente', com valor de intensidade.",
    "C - 'Veloz' caracteriza 'carro' e funciona como adjetivo.",
    "D - 'Porem' estabelece oposicao entre as duas oracoes.",
    "C - 'Aquela' e pronome; 'inteligente' e adjetivo.",
    "B - 'Muito' intensifica a acao verbal e funciona como adverbio.",
  ],
};

const THEME_CONCORDANCIA: ThemeContent = {
  id: "lp-concordancia-verbal-nominal",
  titulo: "Concordancia verbal e nominal",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Concordancia nominal e o ajuste das palavras que acompanham o substantivo (artigo, adjetivo, pronome e numeral), para haver acordo de genero e numero. Concordancia verbal e o ajuste do verbo ao nucleo do sujeito, em numero e pessoa. Em termos simples: no nominal, o nome comanda os termos que o cercam; no verbal, o sujeito comanda o verbo.",
  diaADia: [
    "Clareza: evita frase ambigua e reduz ruido de interpretacao.",
    "Coesao: mantem o encadeamento logico e gramatical entre os termos.",
    "Precisao formal: garante escrita consistente na norma-padrao.",
    "Leitura tecnica: ajuda a localizar nucleo do sujeito em periodos longos.",
  ],
  exemploTexto: "Aquelas tortas sao muito gostosas. Nos vamos a festa.",
  exemploCompreensao:
    "Compreensao: 'aquelas' e 'gostosas' concordam com 'tortas' (feminino plural); 'vamos' concorda com 'nos' (1a pessoa do plural).",
  exemploInterpretacao:
    "Interpretacao: a concordancia organiza a frase e revela quem pratica a acao e quais termos qualificam cada nome.",
  textoBaseQuestoes:
    "A Vunesp costuma cobrar concordancia em frases longas, com sujeito distante do verbo, verbos impessoais (haver/fazer) e estruturas como 'a maioria de'.",
  questoes: [
    {
      id: "conc-q1",
      enunciado: "Assinale a alternativa em que a concordancia verbal esta correta, de acordo com a norma-padrao:",
      alternativas: [
        { letra: "A", texto: "Fazem muitos anos que nao visito minha cidade natal." },
        { letra: "B", texto: "Haviam muitas pessoas aguardando a abertura dos portoes." },
        { letra: "C", texto: "Sobrou, apos a festa de ontem, apenas duas fatias de bolo." },
        { letra: "D", texto: "Devem haver solucoes mais simples para este problema tecnico." },
        { letra: "E", texto: "Existem, nos arquivos da empresa, documentos muito antigos." },
      ],
      correta: "E",
      comentario:
        "'Existem documentos' concorda com o sujeito no plural. Em A e B, 'fazer' (tempo) e 'haver' (existir) sao impessoais no singular; em D, o correto seria 'deve haver'; em C, o verbo deveria ir ao plural (sobraram).",
    },
    {
      id: "conc-q2",
      enunciado: "Assinale a alternativa que apresenta a concordancia nominal correta:",
      alternativas: [
        { letra: "A", texto: "Seguem anexo as fotos da cerimonia de premiacao." },
        { letra: "B", texto: "E proibido a entrada de pessoas estranhas neste recinto." },
        { letra: "C", texto: "Ela mesma disse que estava meia cansada apos a maratona." },
        { letra: "D", texto: "As janelas da sala de reunioes estao bastantes sujas." },
        { letra: "E", texto: "As escolhas feitas pelo diretor foram consideradas necessarias." },
      ],
      correta: "E",
      comentario:
        "Em E, os termos concordam corretamente. Em A, o correto e 'anexas'; em B, com artigo, fica 'proibida'; em C, 'meio cansada'; em D, 'bastante sujas'.",
    },
    {
      id: "conc-q3",
      enunciado: '"A maioria dos estudantes _______ o resultado do exame com ansiedade." Assinale a alternativa correta:',
      alternativas: [
        { letra: "A", texto: "aguardou" },
        { letra: "B", texto: "aguardaram" },
        { letra: "C", texto: "aguardara" },
        { letra: "D", texto: "aguardariam" },
        { letra: "E", texto: "As alternativas A e B estao gramaticalmente aceitaveis." },
      ],
      correta: "E",
      comentario:
        "Com expressoes partitivas (a maioria de), a concordancia pode ocorrer com o nucleo ('maioria' = singular) ou com o termo especificador ('estudantes' = plural).",
    },
    {
      id: "conc-q4",
      enunciado: "Assinale a alternativa correta quanto a concordancia:",
      alternativas: [
        { letra: "A", texto: "Nao se discute, nesta reuniao, os problemas financeiros." },
        { letra: "B", texto: "Fazem veroes intensos naquela regiao do pais." },
        { letra: "C", texto: "Aluga-se apartamentos mobiliados no centro da cidade." },
        { letra: "D", texto: "Fomos nos quem organizou a festa de despedida." },
        { letra: "E", texto: "Mais de um candidato se cumprimentaram apos o debate." },
      ],
      correta: "D",
      comentario:
        "Com 'quem', o verbo pode ficar na 3a pessoa do singular. Em A, o correto e 'discutem-se os problemas'; em B, 'faz' (tempo); em C, 'alugam-se apartamentos'; em E, 'mais de um' tende ao singular.",
    },
    {
      id: "conc-q5",
      enunciado: '"A organizacao e o planejamento _______ fundamentais para o sucesso do projeto." A lacuna e preenchida corretamente por:',
      alternativas: [
        { letra: "A", texto: "e" },
        { letra: "B", texto: "sou" },
        { letra: "C", texto: "sao" },
        { letra: "D", texto: "seria" },
        { letra: "E", texto: "foi" },
      ],
      correta: "C",
      comentario: "Sujeito composto ('organizacao' + 'planejamento') exige verbo no plural: sao.",
    },
  ],
  gabaritoComentado: [
    "1) E - A forma verbal concorda com o sujeito plural ('documentos').",
    "2) E - Concordancia nominal correta em todos os termos.",
    "3) E - Com 'a maioria de', singular e plural sao aceitos na norma-padrao.",
    "4) D - Com pronome relativo 'quem', e valida a 3a pessoa do singular.",
    "5) C - Sujeito composto exige forma verbal no plural.",
  ],
};

const THEME_REGENCIA: ThemeContent = {
  id: "lp-regencia-verbal-nominal",
  titulo: "Regencia verbal e nominal",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Regencia e a relacao entre termo regente (o elemento que exige complemento) e termo regido (o complemento exigido). Na regencia verbal, o nucleo regente e o verbo, que pode ou nao exigir preposicao. Na regencia nominal, o nucleo regente e um nome (substantivo, adjetivo ou adverbio), que pede preposicao especifica para completar sentido.",
  diaADia: [
    "Garante clareza e precisao semantica, evitando frases com ligacoes inadequadas.",
    "Ajuda a manter elegancia da escrita formal e fluidez entre os termos.",
    "Mudar a preposicao pode mudar o sentido da frase, especialmente com verbos polisemicos.",
    "E base para o uso correto de crase, pois a fusao do 'a' depende da regencia.",
  ],
  exemploTexto: "Eu assisti ao filme ontem, e o medico assistiu o paciente com rapidez.",
  exemploCompreensao:
    "Compreensao: em 'assistir ao filme', o verbo significa ver e exige preposicao 'a'. Em 'assistiu o paciente', o verbo significa ajudar e nao exige preposicao.",
  exemploInterpretacao:
    "Interpretacao: a mudanca de regencia nao e detalhe mecanico; ela redefine o significado do verbo e a relacao logica entre os termos.",
  textoBaseQuestoes:
    "Regencia verbal e nominal exigem dominio de preposicoes em contexto. Verbos como assistir, aspirar, visar, obedecer e chegar, alem de nomes como favoravel, alheio e ansioso, costumam gerar duvidas frequentes.",
  questoes: [
    {
      id: "reg-q1",
      enunciado: "Assinale a alternativa em que a regencia verbal esta em conformidade com a norma-padrao:",
      alternativas: [
        { letra: "A", texto: "O cargo que ele aspirava era muito alto." },
        { letra: "B", texto: "Esqueci-me do caderno na escola." },
        { letra: "C", texto: "Preferia mais trabalhar do que estudar." },
        { letra: "D", texto: "Sempre obedecia o regulamento da empresa." },
        { letra: "E", texto: "Chegou no edificio principal sem atraso." },
      ],
      correta: "B",
      comentario:
        "Em B, esquecer-se rege preposicao 'de'. Em A, o correto e 'a que aspirava'; em C, 'preferia trabalhar a estudar'; em D, 'obedecia ao regulamento'.",
    },
    {
      id: "reg-q2",
      enunciado:
        "Muitos funcionarios sao favoraveis ___ mudancas, mas mostram-se impacientes ___ a demora. Assinale a alternativa correta:",
      alternativas: [
        { letra: "A", texto: "as / com" },
        { letra: "B", texto: "as / por" },
        { letra: "C", texto: "com as / de" },
        { letra: "D", texto: "a / perante" },
        { letra: "E", texto: "as / perante" },
      ],
      correta: "A",
      comentario:
        "Favoravel rege preposicao 'a' (a + as = as/às no uso acentuado), e impaciente rege preposicao 'com'.",
    },
    {
      id: "reg-q3",
      enunciado: "Assinale a alternativa correta quanto a regencia do verbo 'visar' (sentido de objetivo/pretensao):",
      alternativas: [
        { letra: "A", texto: "O projeto visa o bem-estar de todos." },
        { letra: "B", texto: "O projeto visa ao bem-estar de todos." },
        { letra: "C", texto: "O projeto visa pelo bem-estar de todos." },
        { letra: "D", texto: "O projeto visa com o bem-estar de todos." },
        { letra: "E", texto: "O projeto visa no bem-estar de todos." },
      ],
      correta: "B",
      comentario: "No sentido de almejar/ter por objetivo, 'visar' rege preposicao 'a': visar a algo.",
    },
    {
      id: "reg-q4",
      enunciado:
        "(Adaptada) 'A confianca _____ diretoria era visivel, embora o gerente fosse alheio _____ problemas internos.'",
      alternativas: [
        { letra: "A", texto: "na / dos" },
        { letra: "B", texto: "pela / com os" },
        { letra: "C", texto: "a / aos" },
        { letra: "D", texto: "da / nos" },
        { letra: "E", texto: "para a / aos" },
      ],
      correta: "C",
      comentario:
        "Confianca em/a alguem (na diretoria/ a diretoria, conforme construcao) e alheio a algo. Com plural masculino: aos problemas.",
    },
    {
      id: "reg-q5",
      enunciado: "Assinale a alternativa em que o uso da preposicao apos o verbo esta incorreto:",
      alternativas: [
        { letra: "A", texto: "O filho sempre perdoava ao pai." },
        { letra: "B", texto: "Informei-os de que o prazo acabou." },
        { letra: "C", texto: "Chegamos finalmente no destino final." },
        { letra: "D", texto: "Ele pagou o debito ao banco." },
        { letra: "E", texto: "Aspirava a uma vida mais tranquila." },
      ],
      correta: "C",
      comentario: "Na norma-padrao, 'chegar' rege preposicao 'a': chegar a/ao destino.",
    },
  ],
  gabaritoComentado: [
    "1) B - Esquecer-se rege 'de'. As demais trazem desvios classicos de regencia.",
    "2) A - Favoravel a + mudancas; impaciente com a demora.",
    "3) B - Visar, no sentido de objetivo, pede preposicao 'a'.",
    "4) C - A construcao correta mantem relacao com 'a' e plural em 'aos problemas'.",
    "5) C - O correto e 'Chegamos ao destino final'.",
  ],
};

const THEME_CRASE: ThemeContent = {
  id: "lp-crase",
  titulo: "Crase",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Crase e o fenomeno em que dois 'a' se encontram: a preposicao 'a' (exigida por verbo ou nome) + o artigo feminino 'a' (que acompanha palavra feminina). Essa fusao e marcada pelo acento grave: a + a = à.",
  diaADia: [
    "Mantem fluidez da leitura e evita sequencias truncadas.",
    "Evita ambiguidades de sentido, como em 'lave a mao' x 'lave à mao'.",
    "E obrigatoria em horas exatas: 'Chego às 14h'.",
    "Aparece em locucoes femininas: às vezes, à tarde, à deriva, à moda de.",
    "Teste util: trocar termo feminino por masculino. Se surgir 'ao', geralmente ha crase no feminino.",
  ],
  exemploTexto: "Fomos à escola às oito horas e voltamos à tarde.",
  exemploCompreensao:
    "Compreensao: em 'à escola', ha regencia de 'ir a' + artigo feminino; em 'às oito horas', ha locucao de hora exata; em 'à tarde', locucao adverbial feminina.",
  exemploInterpretacao:
    "Interpretacao: a crase marca relacoes sintaticas de regencia e pode alterar sentido, nao sendo apenas recurso grafico.",
  textoBaseQuestoes:
    "A Vunesp costuma misturar regencia verbal/nominal, pronomes e locucoes para avaliar uso de crase com precisao.",
  questoes: [
    {
      id: "crase-q1",
      enunciado:
        'Assinale a alternativa que preenche, correta e respectivamente, as lacunas: "O candidato demonstrou fidelidade ___ propostas e dedicou-se ___ tarefas com afinco, visando ___ aprovacao no concurso."',
      alternativas: [
        { letra: "A", texto: "as - a - a" },
        { letra: "B", texto: "às - as - à" },
        { letra: "C", texto: "às - às - à" },
        { letra: "D", texto: "as - às - a" },
        { letra: "E", texto: "a - as - a" },
      ],
      correta: "C",
      comentario:
        "Fidelidade a + as propostas = às; dedicou-se a + as tarefas = às; visar a + a aprovacao = à.",
    },
    {
      id: "crase-q2",
      enunciado: "O acento indicativo de crase esta empregado corretamente em:",
      alternativas: [
        { letra: "A", texto: "O documento foi entregue à ele ontem." },
        { letra: "B", texto: "O turista comecou à caminhar pela orla." },
        { letra: "C", texto: "Nao damos valor à coisas banais." },
        { letra: "D", texto: "O palestrante referiu-se à questao ambiental." },
        { letra: "E", texto: "Voltou à casa para buscar os autos." },
      ],
      correta: "D",
      comentario:
        "Nao ha crase antes de pronome pessoal (ele), antes de verbo (caminhar) ou quando falta artigo. Em D, a construcao esta correta.",
    },
    {
      id: "crase-q3",
      enunciado: "Assinale a alternativa em que o uso da crase e obrigatorio:",
      alternativas: [
        { letra: "A", texto: "O medico atende de segunda a sexta." },
        { letra: "B", texto: "Sairemos de casa às dez horas." },
        { letra: "C", texto: "Peca desculpas a sua mae agora." },
        { letra: "D", texto: "Nao fomos a festa nenhuma." },
        { letra: "E", texto: "Entreguei o aviso a coordenadora." },
      ],
      correta: "B",
      comentario: "Horas exatas exigem crase obrigatoria: às dez horas.",
    },
    {
      id: "crase-q4",
      enunciado:
        '"O acesso ___ internet trouxe beneficios ___ populacoes que vivem ___ distancia dos grandes centros."',
      alternativas: [
        { letra: "A", texto: "à - às - à" },
        { letra: "B", texto: "a - as - a" },
        { letra: "C", texto: "à - as - a" },
        { letra: "D", texto: "a - às - à" },
        { letra: "E", texto: "à - as - à" },
      ],
      correta: "A",
      comentario:
        "Acesso a + a internet = à; beneficios a + as populacoes = às; viver à distancia (determinada) admite crase.",
    },
    {
      id: "crase-q5",
      enunciado: "Assinale a alternativa correta quanto ao uso da crase:",
      alternativas: [
        { letra: "A", texto: "O menino andava à cavalo." },
        { letra: "B", texto: "Ficamos cara à cara com o perigo." },
        { letra: "C", texto: "Assistimos à peca de teatro favorita dela." },
        { letra: "D", texto: "O prazo vai de hoje à amanha." },
        { letra: "E", texto: "Entregou o oficio à um servidor." },
      ],
      correta: "C",
      comentario:
        "Nao ha crase antes de palavra masculina, em expressoes com palavras repetidas, antes de 'amanha' e antes de artigo indefinido. Em C, a regencia de 'assistir a' + artigo feminino exige crase.",
    },
  ],
  gabaritoComentado: [
    "1) C - Os tres pontos exigem fusao de preposicao + artigo feminino.",
    "2) D - Emprego correto de crase por regencia e artigo feminino.",
    "3) B - Em horas exatas, a crase e obrigatoria.",
    "4) A - Regencia e artigo feminino justificam crase nas tres lacunas.",
    "5) C - Caso regular de verbo que rege preposicao 'a' com substantivo feminino definido.",
  ],
};

const THEME_SINTAXE_ORACAO_PERIODO: ThemeContent = {
  id: "lp-sintaxe-oracao-periodo",
  titulo: "Sintaxe da oracao e do periodo",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "A sintaxe da oracao analisa a estrutura interna de uma unica oracao com verbo: sujeito, predicado, termos integrantes e termos acessorios. Ja a sintaxe do periodo analisa como as oracoes se organizam entre si dentro de um enunciado completo, distinguindo periodo simples (uma oracao) e periodo composto (duas ou mais oracoes), por coordenacao ou subordinacao.",
  diaADia: [
    "Evita ambiguidades ao deixar claro quem pratica a acao, qual acao foi praticada e sobre quem ela recai.",
    "Aprimora o uso da pontuacao com base estrutural: regra central, nao separar sujeito de verbo por virgula.",
    "Melhora a coesao e a progressao logica do texto ao organizar relacoes de causa, oposicao, explicacao e conclusao.",
    "Facilita leitura analitica de frases longas ao identificar nucleo do sujeito, predicado e tipo de oracao.",
  ],
  exemploTexto: "O concurseiro estudou a materia ontem e foi dormir cedo.",
  exemploCompreensao:
    "Compreensao: no primeiro trecho, o sujeito e 'o concurseiro', o verbo e 'estudou', o complemento e 'a materia' e 'ontem' funciona como adjunto adverbial de tempo.",
  exemploInterpretacao:
    "Interpretacao: ha periodo composto por coordenacao, pois as duas oracoes ('estudou' e 'foi dormir') preservam sentido completo e se unem por conectivo aditivo.",
  textoBaseQuestoes:
    "A Vunesp costuma cobrar funcao sintatica de termos, classificacao de oracoes subordinadas e coordenadas, valor de conjuncoes e efeitos de pontuacao ligados a estrutura da frase.",
  questoes: [
    {
      id: "sin-q1",
      enunciado: "(VUNESP) Assinale a alternativa em que o termo destacado exerce a funcao de sujeito.",
      alternativas: [
        { letra: "A", texto: "Alugaram-se muitas casas na praia." },
        { letra: "B", texto: "O cafe, bebi-o com pressa." },
        { letra: "C", texto: "Entregaram o pacote ao destinatario." },
        { letra: "D", texto: "Necessita-se de ajuda." },
        { letra: "E", texto: "Ontem, trovejou muito." },
      ],
      correta: "A",
      comentario:
        "Em 'Alugaram-se muitas casas', o 'se' e partícula apassivadora e 'muitas casas' funciona como sujeito paciente.",
    },
    {
      id: "sin-q2",
      enunciado:
        "(VUNESP) No periodo: 'O cientista afirmou que a pesquisa e conclusiva', a oracao destacada e:",
      alternativas: [
        { letra: "A", texto: "Coordenada sindetica aditiva." },
        { letra: "B", texto: "Subordinada substantiva objetiva direta." },
        { letra: "C", texto: "Subordinada adverbial temporal." },
        { letra: "D", texto: "Oracao principal." },
        { letra: "E", texto: "Subordinada adjetiva restritiva." },
      ],
      correta: "B",
      comentario:
        "Quem afirma, afirma algo. A oracao 'que a pesquisa e conclusiva' completa o verbo 'afirmou' como objeto direto oracional.",
    },
    {
      id: "sin-q3",
      enunciado: "(VUNESP) Em 'Os alunos, que estudam muito, passam', a parte destacada e uma oracao:",
      alternativas: [
        { letra: "A", texto: "Coordenada explicativa." },
        { letra: "B", texto: "Subordinada adverbial final." },
        { letra: "C", texto: "Subordinada adjetiva explicativa." },
        { letra: "D", texto: "Subordinada adjetiva restritiva." },
        { letra: "E", texto: "Sujeito composto." },
      ],
      correta: "C",
      comentario:
        "A oracao entre virgulas, introduzida por pronome relativo 'que', explica o antecedente 'alunos': adjetiva explicativa.",
    },
    {
      id: "sin-q4",
      enunciado: "(VUNESP) 'O sol brilhou, porem a chuva veio logo em seguida.' A conjuncao 'porem' estabelece relacao de:",
      alternativas: [
        { letra: "A", texto: "Conclusao." },
        { letra: "B", texto: "Adicao." },
        { letra: "C", texto: "Alternancia." },
        { letra: "D", texto: "Adversidade (oposicao)." },
        { letra: "E", texto: "Explicacao." },
      ],
      correta: "D",
      comentario:
        "'Porem' e conjuncao coordenativa adversativa, indicando oposicao entre as duas oracoes coordenadas.",
    },
    {
      id: "sin-q5",
      enunciado: "(VUNESP) Analise a frase: 'Aos vencedores, as batatas'. O termo 'Aos vencedores' e sintaticamente:",
      alternativas: [
        { letra: "A", texto: "Sujeito." },
        { letra: "B", texto: "Objeto indireto." },
        { letra: "C", texto: "Aposto." },
        { letra: "D", texto: "Vocativo." },
        { letra: "E", texto: "Adjunto adnominal." },
      ],
      correta: "B",
      comentario:
        "A construcao eliptica equivale a 'dar as batatas aos vencedores'; o termo preposicionado indica destinatario (objeto indireto).",
    },
  ],
  gabaritoComentado: [
    "1) A - Em voz passiva sintética, 'muitas casas' e sujeito paciente.",
    "2) B - A oracao completiva exerce funcao de objeto direto do verbo 'afirmou'.",
    "3) C - Oracao adjetiva explicativa vem isolada por virgulas.",
    "4) D - 'Porem' marca oposicao entre as ideias.",
    "5) B - Termo preposicionado com valor de destinatario: objeto indireto.",
  ],
};

const THEME_COLOCACAO_PRONOMINAL: ThemeContent = {
  id: "lp-colocacao-pronominal",
  titulo: "Colocacao pronominal",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Colocacao pronominal e o conjunto de regras que define a posicao dos pronomes obliquos atonos (me, te, se, o, a, lhe, nos, vos, os, as, lhes) em relacao ao verbo. Ha tres posicoes possiveis: proclise (antes do verbo), enclise (depois do verbo) e mesoclise (no meio do verbo).",
  diaADia: [
    "Organiza a frase na norma-padrao, preservando clareza e fluidez na leitura.",
    "Evita construcoes inadequadas em escrita formal, especialmente em textos argumentativos e administrativos.",
    "Permite reconhecer palavras atrativas de pronome (como negativas, pronomes relativos e conjuncoes subordinativas).",
    "Ajuda a distinguir quando usar proclise, enclise e mesoclise em funcao do contexto sintatico.",
  ],
  exemploTexto:
    "Nunca se esqueca de revisar o texto. Diga-me a verdade. Realizar-se-a o encontro na proxima semana.",
  exemploCompreensao:
    "Compreensao: em 'Nunca se esqueca', a palavra negativa atrai o pronome (proclise); em 'Diga-me', ocorre enclise; em 'Realizar-se-a', ha mesoclise por verbo no futuro sem elemento atrativo.",
  exemploInterpretacao:
    "Interpretacao: a posicao do pronome nao e detalhe estetico; ela decorre de gatilhos sintaticos e altera o nivel de formalidade da construcao.",
  textoBaseQuestoes:
    "Em textos formais, a colocacao pronominal exige atencao aos elementos atrativos e ao tempo verbal. A escolha entre proclise, enclise e mesoclise depende da estrutura da frase.",
  questoes: [
    {
      id: "coloc-q1",
      enunciado: "Assinale a alternativa em que a colocacao pronominal esta em conformidade com a norma-padrao:",
      alternativas: [
        { letra: "A", texto: "Me avisaram que a prova seria hoje." },
        { letra: "B", texto: "Ninguem informou-nos sobre o atraso do trem." },
        { letra: "C", texto: "Quem te disse que eu nao viria?" },
        { letra: "D", texto: "Sempre direi-lhe a verdade, custe o que custar." },
        { letra: "E", texto: "Se tratava de um assunto muito delicado." },
      ],
      correta: "C",
      comentario:
        "Pronomes interrogativos e relativos funcionam como elemento atrativo. Em 'Quem te disse', a proclise esta corretamente aplicada.",
    },
    {
      id: "coloc-q2",
      enunciado: '"Caso o funcionario se sinta mal, deve-se chamar o medico." Sobre a frase acima, a gramatica diz que:',
      alternativas: [
        { letra: "A", texto: "Esta errada, pois nunca se usa pronome apos o verbo." },
        { letra: "B", texto: "Esta correta, pois 'caso' atrai o pronome e, apos a virgula, a enclise em 'deve-se' e valida." },
        { letra: "C", texto: "O 'se' apos o verbo 'deve' deveria estar antes dele." },
        { letra: "D", texto: "'Caso se sinta' esta errado; o correto seria 'Caso sinta-se'." },
      ],
      correta: "B",
      comentario:
        "A conjuncao 'caso' atrai proclise na primeira oracao; na segunda, 'deve-se' segue enclise regular em inicio de segmento.",
    },
    {
      id: "coloc-q3",
      enunciado: "Assinale a frase que apresenta erro de colocacao:",
      alternativas: [
        { letra: "A", texto: "Nao me venha com desculpas." },
        { letra: "B", texto: "Quando o viu, ela sorriu." },
        { letra: "C", texto: "Tudo se resolveu conforme o planejado." },
        { letra: "D", texto: "Entregarei-te os documentos amanha sem falta." },
        { letra: "E", texto: "Ocorreu-me uma ideia brilhante." },
      ],
      correta: "D",
      comentario:
        "Com verbo no futuro do presente, sem atrativo, a forma recomendada e mesoclise: 'Entregar-te-ei'.",
    },
    {
      id: "coloc-q4",
      enunciado: "Substituindo o termo em destaque em 'O diretor cumprimentou os alunos', assinale a alternativa correta:",
      alternativas: [
        { letra: "A", texto: "O diretor cumprimentou-os." },
        { letra: "B", texto: "O diretor os cumprimentou." },
        { letra: "C", texto: "O diretor cumprimentou-lhes." },
        { letra: "D", texto: "O diretor cumprimentou eles." },
      ],
      correta: "A",
      comentario:
        "'Os alunos' e objeto direto, substituido por 'os'. Na construcao dada, a enclise 'cumprimentou-os' esta correta.",
    },
    {
      id: "coloc-q5",
      enunciado:
        '"Nada ________ convenceria a mudar de ideia, pois ele sempre ________ fiel aos seus principios." Assinale a alternativa correta:',
      alternativas: [
        { letra: "A", texto: "o ... manteve-se" },
        { letra: "B", texto: "lhe ... se manteve" },
        { letra: "C", texto: "o ... se manteve" },
        { letra: "D", texto: "lo ... se manteve" },
      ],
      correta: "C",
      comentario:
        "'Nada' e elemento atrativo e pede proclise ('Nada o convenceria'). 'Sempre' tambem atrai pronome: 'sempre se manteve'.",
    },
  ],
  gabaritoComentado: [
    "1) C - Elemento interrogativo atrai o pronome para antes do verbo.",
    "2) B - Ha proclise apos 'caso' e enclise regular em 'deve-se'.",
    "3) D - Com futuro do presente, sem atrativo, prefere-se mesoclise.",
    "4) A - Objeto direto plural substituido por pronome obliquo 'os' em enclise.",
    "5) C - 'Nada' e 'sempre' funcionam como elementos atrativos de proclise.",
  ],
};

const THEME_DIREITO_CONSTITUCIONAL_PRINCIPIOS: ThemeContent = {
  id: "dc-principios-fundamentais",
  titulo: "Direito Constitucional - Principios fundamentais",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Os principios fundamentais sao os alicerces da Constituicao Federal (arts. 1 a 4). Eles definem a identidade do Estado brasileiro, os valores centrais da Republica e as diretrizes de atuacao interna e internacional. O estudo envolve distinguir fundamentos, objetivos e principios de relacoes internacionais.",
  diaADia: [
    "Guiam a elaboracao e a interpretacao das leis, impedindo normas contrarias aos valores constitucionais.",
    "Definem a identidade institucional do Brasil como Republica Federativa e Estado Democratico de Direito.",
    "Protegem a dignidade da pessoa humana como eixo da ordem juridica.",
    "Exigem que o poder publico atue para reduzir desigualdades e promover o bem de todos.",
  ],
  exemploTexto:
    "Art. 1o (fundamentos), Art. 2o (separacao de Poderes), Art. 3o (objetivos da Republica) e Art. 4o (principios nas relacoes internacionais).",
  exemploCompreensao:
    "Compreensao: dignidade da pessoa humana e fundamento (art. 1o), enquanto erradicar a pobreza e objetivo fundamental (art. 3o).",
  exemploInterpretacao:
    "Interpretacao: a Vunesp costuma confundir fundamento com objetivo. Fundamento e base identitaria permanente; objetivo e meta a ser perseguida pelo Estado.",
  textoBaseQuestoes:
    "Nos principios fundamentais, a Constituicao organiza a base do Estado brasileiro: fundamentos da Republica (art. 1o), separacao e harmonia entre os Poderes (art. 2o), objetivos fundamentais (art. 3o) e principios das relacoes internacionais (art. 4o).",
  questoes: [
    {
      id: "dcp-q1",
      enunciado: "De acordo com a Constituicao Federal, a dignidade da pessoa humana e considerada:",
      alternativas: [
        { letra: "A", texto: "Objetivo fundamental da Republica." },
        { letra: "B", texto: "Principio de relacao internacional." },
        { letra: "C", texto: "Fundamento da Republica." },
        { letra: "D", texto: "Diretriz exclusiva do Poder Judiciario." },
        { letra: "E", texto: "Norma facultativa." },
      ],
      correta: "C",
      comentario: "A dignidade da pessoa humana esta no art. 1o, III, como fundamento da Republica Federativa do Brasil.",
    },
    {
      id: "dcp-q2",
      enunciado: "A erradicacao da pobreza e a reducao das desigualdades sociais sao:",
      alternativas: [
        { letra: "A", texto: "Fundamentos da Republica Federativa do Brasil." },
        { letra: "B", texto: "Objetivos fundamentais da Republica Federativa do Brasil." },
        { letra: "C", texto: "Principios das relacoes internacionais." },
        { letra: "D", texto: "Poderes da Uniao." },
        { letra: "E", texto: "Clausulas pétreas implícitas." },
      ],
      correta: "B",
      comentario: "Erradicar a pobreza e reduzir desigualdades esta no art. 3o, III, como objetivo fundamental.",
    },
    {
      id: "dcp-q3",
      enunciado: "Nas relacoes internacionais, o Brasil rege-se, entre outros, pelo principio do:",
      alternativas: [
        { letra: "A", texto: "Pluralismo politico." },
        { letra: "B", texto: "Valores sociais do trabalho." },
        { letra: "C", texto: "Soberania popular." },
        { letra: "D", texto: "Repudio ao terrorismo e ao racismo." },
        { letra: "E", texto: "Promocao do bem de todos, sem preconceitos." },
      ],
      correta: "D",
      comentario: "O art. 4o, VIII, preve repudio ao terrorismo e ao racismo como principio de relacoes internacionais.",
    },
    {
      id: "dcp-q4",
      enunciado: "Aponte a alternativa que apresenta um Poder da Uniao, conforme o art. 2o da CF:",
      alternativas: [
        { letra: "A", texto: "Ministerio Publico." },
        { letra: "B", texto: "Forcas Armadas." },
        { letra: "C", texto: "Poder Legislativo." },
        { letra: "D", texto: "Policia Federal." },
        { letra: "E", texto: "Advocacia-Geral da Uniao." },
      ],
      correta: "C",
      comentario: "Os Poderes da Uniao sao Legislativo, Executivo e Judiciario, independentes e harmonicos entre si.",
    },
    {
      id: "dcp-q5",
      enunciado: "Constitui objetivo fundamental da Republica Federativa do Brasil, previsto no art. 3o da CF:",
      alternativas: [
        { letra: "A", texto: "Autodeterminacao dos povos." },
        { letra: "B", texto: "Concessao de asilo politico." },
        { letra: "C", texto: "Pluralismo politico." },
        { letra: "D", texto: "Garantir o desenvolvimento nacional." },
        { letra: "E", texto: "Independencia nacional." },
      ],
      correta: "D",
      comentario: "Garantir o desenvolvimento nacional aparece no art. 3o, II, como objetivo fundamental.",
    },
  ],
  gabaritoComentado: [
    "C - Dignidade da pessoa humana integra os fundamentos do art. 1o (SO-CI-DI-VA-PLU).",
    "B - Erradicacao da pobreza e reducao das desigualdades sao objetivos do art. 3o.",
    "D - Repudio ao terrorismo e ao racismo e principio do art. 4o (relacoes internacionais).",
    "C - Art. 2o: Poder Legislativo, Executivo e Judiciario.",
    "D - Garantir o desenvolvimento nacional e objetivo fundamental (art. 3o, II).",
  ],
  artigosTema: [
    {
      artigo: "Art. 1o da Constituicao Federal",
      leiSeca:
        "A Republica Federativa do Brasil, formada pela uniao indissoluvel dos Estados e Municipios e do Distrito Federal, constitui-se em Estado Democratico de Direito e tem como fundamentos: I - a soberania; II - a cidadania; III - a dignidade da pessoa humana; IV - os valores sociais do trabalho e da livre iniciativa; V - o pluralismo politico.",
      interpretacaoExemplo:
        "Interpretacao: o art. 1o define a identidade constitucional do Brasil e seus valores estruturantes (SO-CI-DI-VA-PLU). Exemplo: o pluralismo politico legitima a existencia de diferentes partidos e correntes ideologicas.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art1",
    },
    {
      artigo: "Art. 2o da Constituicao Federal",
      leiSeca: "Sao Poderes da Uniao, independentes e harmonicos entre si, o Legislativo, o Executivo e o Judiciario.",
      interpretacaoExemplo:
        "Interpretacao: a separacao de Poderes evita concentracao de poder e cria freios institucionais reciprocos. Exemplo: o Executivo administra, mas seus atos podem ser controlados pelo Judiciario e fiscalizados pelo Legislativo.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art2",
    },
    {
      artigo: "Art. 3o da Constituicao Federal",
      leiSeca:
        "Constituem objetivos fundamentais da Republica Federativa do Brasil: I - construir uma sociedade livre, justa e solidaria; II - garantir o desenvolvimento nacional; III - erradicar a pobreza e a marginalizacao e reduzir as desigualdades sociais e regionais; IV - promover o bem de todos, sem preconceitos de origem, raca, sexo, cor, idade e quaisquer outras formas de discriminacao.",
      interpretacaoExemplo:
        "Interpretacao: o art. 3o descreve metas de Estado, com verbos de acao e perspectiva programatica. Exemplo: politicas de transferencia de renda e inclusao social visam reduzir desigualdades e enfrentar pobreza estrutural.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art3",
    },
    {
      artigo: "Art. 4o da Constituicao Federal",
      leiSeca:
        "A Republica Federativa do Brasil rege-se nas suas relacoes internacionais pelos seguintes principios: I - independencia nacional; II - prevalencia dos direitos humanos; III - autodeterminacao dos povos; IV - nao-intervencao; V - igualdade entre os Estados; VI - defesa da paz; VII - solucao pacifica dos conflitos; VIII - repudio ao terrorismo e ao racismo; IX - cooperacao entre os povos para o progresso da humanidade; X - concessao de asilo politico.",
      interpretacaoExemplo:
        "Interpretacao: o Brasil adota orientacao diplomatica, cooperativa e de defesa dos direitos humanos no plano externo. Exemplo: a concessao de asilo politico protege perseguicoes politicas em consonancia com o texto constitucional.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art4",
    },
  ],
};

const THEME_DIREITO_CONSTITUCIONAL_DIREITOS_GARANTIAS: ThemeContent = {
  id: "dc-direitos-garantias",
  titulo: "Direitos e garantias fundamentais",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Direitos e garantias fundamentais sao o nucleo protetivo do art. 5o da Constituicao. Direitos sao bens e vantagens juridicas protegidas (vida, liberdade, igualdade, seguranca e propriedade). Garantias sao instrumentos que defendem esses direitos contra violacoes, como habeas corpus, mandado de seguranca e direito de indenizacao.",
  diaADia: [
    "Limitar o poder do Estado e impedir abuso de autoridade, preservando liberdade e dignidade humana.",
    "Assegurar tratamento igual perante a lei e protecao da esfera privada (honra, imagem, intimidade e domicilio).",
    "Fornecer meios juridicos para reagir quando um direito e violado, com reparacao material e moral quando cabivel.",
    "Fixar regras objetivas sobre entrada em domicilio: flagrante, desastre, socorro (qualquer hora) e ordem judicial somente durante o dia.",
  ],
  exemploTexto:
    "Voce possui direito de ir e vir. Se houver prisao ilegal, a garantia constitucional adequada e o habeas corpus para restaurar a liberdade.",
  exemploCompreensao:
    "Compreensao: direitos e garantias atuam juntos: direito protege o bem juridico; garantia oferece o mecanismo de defesa.",
  exemploInterpretacao:
    "Interpretacao: a Vunesp costuma cobrar literalidade do art. 5o e diferenca entre regra geral (inviolabilidade) e excecoes constitucionais expressas.",
  textoBaseQuestoes:
    "O art. 5o da Constituicao reune direitos e garantias fundamentais e estabelece limites objetivos ao poder estatal. A banca costuma cobrar texto literal, excecoes e correlacao entre incisos.",
  questoes: [
    {
      id: "dcdg-q1",
      enunciado:
        "Segundo o art. 5o da Constituicao Federal, sobre entrada em domicilio sem consentimento do morador, e correto afirmar que:",
      alternativas: [
        { letra: "A", texto: "Pode ocorrer a qualquer hora, desde que haja determinacao judicial." },
        { letra: "B", texto: "Pode ocorrer durante a noite, em caso de determinacao judicial." },
        { letra: "C", texto: "Pode ocorrer a qualquer hora em caso de flagrante delito ou desastre." },
        { letra: "D", texto: "Nunca pode ocorrer sem o consentimento do morador." },
      ],
      correta: "C",
      comentario:
        "A ordem judicial autoriza entrada apenas durante o dia. Flagrante, desastre e socorro autorizam entrada a qualquer hora.",
    },
    {
      id: "dcdg-q2",
      enunciado: "A Constituicao Federal garante que homens e mulheres:",
      alternativas: [
        { letra: "A", texto: "Sao iguais apenas nos deveres, mas diferentes nos direitos." },
        { letra: "B", texto: "Sao iguais em direitos e obrigacoes, nos termos da Constituicao." },
        { letra: "C", texto: "Tem direitos diferentes devido a condicao biologica, em qualquer caso." },
        { letra: "D", texto: "Sao iguais apenas quando houver lei complementar especifica." },
      ],
      correta: "B",
      comentario: "A alternativa reproduz a literalidade do art. 5o, inciso I.",
    },
    {
      id: "dcdg-q3",
      enunciado:
        "O principio segundo o qual " +
        '"ninguem sera obrigado a fazer ou deixar de fazer alguma coisa senao em virtude de lei"' +
        " e o principio da:",
      alternativas: [
        { letra: "A", texto: "Fraternidade." },
        { letra: "B", texto: "Solidariedade." },
        { letra: "C", texto: "Legalidade." },
        { letra: "D", texto: "Ampla defesa." },
      ],
      correta: "C",
      comentario: "Trata-se do principio da legalidade, previsto no art. 5o, inciso II.",
    },
    {
      id: "dcdg-q4",
      enunciado:
        "Caso intimidade, vida privada, honra ou imagem sejam violadas, a Constituicao assegura:",
      alternativas: [
        { letra: "A", texto: "Apenas pedido de desculpas publico." },
        { letra: "B", texto: "Direito a indenizacao pelo dano material ou moral." },
        { letra: "C", texto: "Prisao imediata do infrator sem julgamento." },
        { letra: "D", texto: "Ausencia de reparacao financeira, com resposta apenas criminal." },
      ],
      correta: "B",
      comentario: "E a previsao literal do art. 5o, inciso X, com tutela civil da personalidade.",
    },
    {
      id: "dcdg-q5",
      enunciado:
        "Em caso de iminente perigo publico, a autoridade competente podera usar propriedade particular:",
      alternativas: [
        { letra: "A", texto: "Sem necessidade de pagar qualquer indenizacao, mesmo com dano." },
        { letra: "B", texto: "Apenas se o proprietario autorizar formalmente." },
        { letra: "C", texto: "Assegurada ao proprietario indenizacao ulterior, se houver dano." },
        { letra: "D", texto: "Somente se o imovel estiver abandonado." },
      ],
      correta: "C",
      comentario: "Aplicacao direta do art. 5o, inciso XXV: uso administrativo com indenizacao posterior se houver dano.",
    },
  ],
  gabaritoComentado: [
    "C - Flagrante, desastre e socorro permitem ingresso a qualquer hora; ordem judicial, apenas durante o dia.",
    "B - Igualdade de homens e mulheres em direitos e obrigacoes (art. 5o, I).",
    "C - Principio da legalidade (art. 5o, II).",
    "B - Violacao de intimidade, honra, imagem ou vida privada gera direito a indenizacao material e moral (art. 5o, X).",
    "C - Perigo publico autoriza uso de propriedade particular com indenizacao ulterior em caso de dano (art. 5o, XXV).",
  ],
  artigosTema: [
    {
      artigo: "Art. 5o, caput, da Constituicao Federal",
      leiSeca:
        "Todos sao iguais perante a lei, sem distincao de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no Pais a inviolabilidade do direito a vida, a liberdade, a igualdade, a seguranca e a propriedade, nos termos seguintes.",
      interpretacaoExemplo:
        "Interpretacao: o caput fixa igualdade formal e enumera direitos-base. Exemplo: qualquer pessoa em territorio nacional pode invocar tutela jurisdicional contra violacao de liberdade ou propriedade.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5",
    },
    {
      artigo: "Art. 5o, I, da Constituicao Federal",
      leiSeca: "Homens e mulheres sao iguais em direitos e obrigacoes, nos termos desta Constituicao.",
      interpretacaoExemplo:
        "Interpretacao: veda discriminacao arbitraria por genero. Exemplo: nao se admite diferenca remuneratoria para funcao equivalente sem fundamento constitucional.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5",
    },
    {
      artigo: "Art. 5o, II, da Constituicao Federal",
      leiSeca: "Ninguem sera obrigado a fazer ou deixar de fazer alguma coisa senao em virtude de lei.",
      interpretacaoExemplo:
        "Interpretacao: para o particular, prevalece autonomia com limitacao legal; para a Administracao, so e licito agir dentro da lei. Exemplo: nao ha sancao valida sem previsao normativa anterior.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5",
    },
    {
      artigo: "Art. 5o, X, da Constituicao Federal",
      leiSeca:
        "Sao inviolaveis a intimidade, a vida privada, a honra e a imagem das pessoas, assegurado o direito a indenizacao pelo dano material ou moral decorrente de sua violacao.",
      interpretacaoExemplo:
        "Interpretacao: protege direitos da personalidade e admite reparacao civil. Exemplo: publicacao nao autorizada de imagem para fins lucrativos pode gerar indenizacao.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5",
    },
    {
      artigo: "Art. 5o, XI, da Constituicao Federal",
      leiSeca:
        "A casa e asilo inviolavel do individuo, ninguem nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinacao judicial.",
      interpretacaoExemplo:
        "Interpretacao: regra e inviolabilidade domiciliar; excecoes sao taxativas. Exemplo: mandado judicial noturno nao autoriza ingresso forcado sem consentimento.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5",
    },
    {
      artigo: "Art. 5o, XXV, da Constituicao Federal",
      leiSeca:
        "No caso de iminente perigo publico, a autoridade competente podera usar de propriedade particular, assegurada ao proprietario indenizacao ulterior, se houver dano.",
      interpretacaoExemplo:
        "Interpretacao: e limitacao administrativa excepcional, voltada ao interesse coletivo urgente. Exemplo: uso de terreno privado para acesso de bombeiros em incendio, com indenizacao posterior se houver prejuizo.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5",
    },
  ],
};

const THEME_DIREITO_CONSTITUCIONAL_ORGANIZACAO_ESTADO: ThemeContent = {
  id: "dc-organizacao-estado",
  titulo: "Organizacao do Estado",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "A Organizacao do Estado (arts. 18 a 33 da Constituicao Federal) define como o Brasil se estrutura politico-administrativamente. O pais adota a forma federativa, com reparticao de competencias entre Uniao, Estados, Distrito Federal e Municipios, todos com autonomia constitucional.",
  diaADia: [
    "Garantir autonomia politico-administrativa de cada ente federativo, evitando concentracao absoluta de poder.",
    "Definir quem legisla, administra e executa cada servico publico em um pais de dimensao continental.",
    "Permitir solucao de problemas locais por autoridades locais, mantendo unidade constitucional nacional.",
    "Distinguir autonomia (autogoverno, auto-organizacao e autoadministracao) de soberania (atributo da Republica Federativa do Brasil).",
  ],
  exemploTexto:
    "A prefeitura regula temas urbanos locais, o Estado organiza servicos estaduais e a Uniao cuida de materias nacionais, como defesa e emissao de passaporte.",
  exemploCompreensao:
    "Compreensao: cada ente federativo atua dentro de competencia propria, definida pela Constituicao.",
  exemploInterpretacao:
    "Interpretacao: a banca costuma confundir autonomia com subordinacao hierarquica. Prefeito nao e subordinado ao governador, nem governador ao presidente em materias de competencia propria.",
  textoBaseQuestoes:
    "A Constituicao distribui o poder entre entes autonomos e organiza competencias. O art. 18 estrutura a federacao; o art. 20 lista bens da Uniao; os arts. 21 e 25 repartem atribuicoes entre Uniao e Estados.",
  questoes: [
    {
      id: "dcoe-q1",
      enunciado: "De acordo com o art. 18 da Constituicao Federal, a organizacao politico-administrativa da Republica Federativa do Brasil compreende:",
      alternativas: [
        { letra: "A", texto: "Apenas Uniao e Estados, com Municipios subordinados aos Estados." },
        { letra: "B", texto: "Uniao, Estados, Distrito Federal e Municipios, todos autonomos." },
        { letra: "C", texto: "Uniao, Estados e Territorios, com Distrito Federal como sede do poder." },
        { letra: "D", texto: "Apenas a Uniao, com autonomia plena sobre os demais." },
      ],
      correta: "B",
      comentario: "O art. 18 afirma expressamente os quatro entes federativos autonomos: Uniao, Estados, Distrito Federal e Municipios.",
    },
    {
      id: "dcoe-q2",
      enunciado: "No que se refere aos bens da Uniao, assinale a alternativa que indica bem pertencente a esse ente federativo, nos termos do art. 20:",
      alternativas: [
        { letra: "A", texto: "Pracas municipais." },
        { letra: "B", texto: "Rodovias estaduais." },
        { letra: "C", texto: "Potenciais de energia hidraulica." },
        { letra: "D", texto: "Escolas de ensino fundamental da prefeitura." },
      ],
      correta: "C",
      comentario: "Os potenciais de energia hidraulica sao bens da Uniao, conforme texto constitucional.",
    },
    {
      id: "dcoe-q3",
      enunciado:
        "Sobre criacao, incorporacao, subdivisao e desmembramento de Estados, a Constituicao preve aprovacao:",
      alternativas: [
        { letra: "A", texto: "Apenas do Presidente da Republica." },
        {
          letra: "B",
          texto: "Da populacao diretamente interessada, por plebiscito, e do Congresso Nacional, por lei complementar.",
        },
        { letra: "C", texto: "Apenas da Assembleia Legislativa do Estado envolvido." },
        { letra: "D", texto: "Por decreto do Supremo Tribunal Federal." },
      ],
      correta: "B",
      comentario: "Regra do art. 18, paragrafo 3o: exige plebiscito da populacao interessada e lei complementar do Congresso Nacional.",
    },
    {
      id: "dcoe-q4",
      enunciado: "A autonomia dos Municipios, no modelo federativo brasileiro, significa que:",
      alternativas: [
        { letra: "A", texto: "O Municipio pode criar moeda propria." },
        { letra: "B", texto: "O Municipio e soberano e pode separar-se do Brasil." },
        {
          letra: "C",
          texto: "O Municipio possui auto-organizacao, autolegislacao e autogoverno, nos limites da Constituicao.",
        },
        { letra: "D", texto: "O Governador nomeia o Prefeito para assegurar ordem federativa." },
      ],
      correta: "C",
      comentario: "Autonomia municipal e constitucional, mas nao equivale a soberania. Soberania pertence a Republica Federativa do Brasil.",
    },
    {
      id: "dcoe-q5",
      enunciado: "Conforme o art. 25, paragrafo 2o, da CF, compete aos Estados explorar diretamente, ou mediante concessao, os servicos locais de:",
      alternativas: [
        { letra: "A", texto: "Correios e telegrafos." },
        { letra: "B", texto: "Emissao de moeda e controle de inflacao." },
        {
          letra: "C",
          texto: "Gas canalizado, vedada a edicao de medida provisoria para sua regulamentacao.",
        },
        { letra: "D", texto: "Defesa aeroespacial e seguranca de fronteiras." },
      ],
      correta: "C",
      comentario: "O texto constitucional atribui aos Estados a exploracao dos servicos locais de gas canalizado, com vedacao de MP sobre a materia.",
    },
  ],
  gabaritoComentado: [
    "B - Art. 18: Uniao, Estados, Distrito Federal e Municipios, todos autonomos.",
    "C - Potenciais de energia hidraulica integram os bens da Uniao (art. 20).",
    "B - Criacao e alteracao de Estados exigem plebiscito + lei complementar do Congresso (art. 18, paragrafo 3o).",
    "C - Autonomia municipal existe, mas nao ha soberania local nem hierarquia entre entes federativos.",
    "C - Art. 25, paragrafo 2o: servicos locais de gas canalizado sao de competencia estadual.",
  ],
  artigosTema: [
    {
      artigo: "Art. 18 da Constituicao Federal",
      leiSeca:
        "A organizacao politico-administrativa da Republica Federativa do Brasil compreende a Uniao, os Estados, o Distrito Federal e os Municipios, todos autonomos, nos termos desta Constituicao.",
      interpretacaoExemplo:
        "Interpretacao: a federacao brasileira e composta por quatro entes autonomos, sem subordinacao hierarquica entre eles. Exemplo: o prefeito exerce competencias locais sem receber ordens diretas do governador em materia municipal.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art18",
    },
    {
      artigo: "Art. 20 da Constituicao Federal",
      leiSeca:
        "Sao bens da Uniao, entre outros, os recursos minerais, inclusive os do subsolo; as cavidades naturais subterraneas e os sitios arqueologicos e pre-historicos; e os potenciais de energia hidraulica.",
      interpretacaoExemplo:
        "Interpretacao: determinados bens estrategicos pertencem a Uniao, mesmo que localizados em territorio estadual ou municipal. Exemplo: descoberta de recurso mineral em area privada nao transfere propriedade do recurso ao dono do terreno.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art20",
    },
    {
      artigo: "Art. 21 da Constituicao Federal",
      leiSeca:
        "Compete a Uniao, entre outras atribuicoes, manter relacoes com Estados estrangeiros, declarar guerra e celebrar a paz, emitir moeda e organizar e manter os servicos postais oficiais.",
      interpretacaoExemplo:
        "Interpretacao: o art. 21 concentra funcoes de interesse nacional e soberano, tipicas de coordenacao central do Estado. Exemplo: emissao da moeda e atividade federal exclusiva.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art21",
    },
    {
      artigo: "Art. 25, paragrafo 2o, da Constituicao Federal",
      leiSeca:
        "Cabe aos Estados explorar diretamente, ou mediante concessao, os servicos locais de gas canalizado, na forma da lei, vedada a edicao de medida provisoria para a sua regulamentacao.",
      interpretacaoExemplo:
        "Interpretacao: a Constituicao atribui competencia material especifica aos Estados para gas canalizado. Exemplo: regulacao estadual de concessao do servico nao pode ser substituida por medida provisoria.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art25",
    },
  ],
};

const THEME_DIREITO_CONSTITUCIONAL_ADMINISTRACAO_PUBLICA: ThemeContent = {
  id: "dc-administracao-publica",
  titulo: "Administracao publica",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Administracao Publica e o conjunto de orgaos, entidades e agentes que exercem a funcao de gerir interesses coletivos. Ela se organiza em Administracao Direta (Uniao, Estados, DF e Municipios) e Administracao Indireta (autarquias, fundacoes, empresas publicas e sociedades de economia mista).",
  diaADia: [
    "Transformar recursos publicos em servicos concretos, como saude, educacao, seguranca e infraestrutura.",
    "Aplicar principios constitucionais para impedir arbitrariedades e garantir transparencia na gestao.",
    "Estabelecer regras de ingresso, carreira, previdencia e estabilidade de servidores.",
    "Organizar a relacao entre eficiencia administrativa, controle legal e responsabilidade com o interesse publico.",
  ],
  exemploTexto:
    "No atendimento em unidade de saude, ha atuacao de agentes publicos, aquisicao de insumos por licitacao e execucao de politica publica financiada por tributos.",
  exemploCompreensao:
    "Compreensao: a Administracao Publica envolve pessoas, estrutura institucional e processos juridicos para executar servicos coletivos.",
  exemploInterpretacao:
    "Interpretacao: os arts. 37 a 41 da Constituicao formam o nucleo normativo da gestao publica, com destaque para principios, concurso publico e estabilidade.",
  textoBaseQuestoes:
    "Os arts. 37 a 41 da Constituicao Federal disciplinam principios, ingresso no servico publico, acumulacao de cargos, regras para servidor eleito, organizacao funcional, previdencia e estabilidade. A Vunesp costuma cobrar literalidade e aplicacao pratica desses dispositivos.",
  questoes: [
    {
      id: "dcap-q1",
      enunciado:
        "No que se refere aos principios constitucionais da Administracao Publica (art. 37), aquele que exige atuacao etica, boa-fe e lealdade institucional e o principio da:",
      alternativas: [
        { letra: "A", texto: "Publicidade." },
        { letra: "B", texto: "Eficiencia." },
        { letra: "C", texto: "Moralidade." },
        { letra: "D", texto: "Impessoalidade." },
      ],
      correta: "C",
      comentario:
        "Moralidade administrativa exige conduta etica e probidade. Nao basta ato formalmente legal; e necessario comportamento compatível com a finalidade publica.",
    },
    {
      id: "dcap-q2",
      enunciado: "De acordo com o art. 41 da Constituicao Federal, o servidor adquire estabilidade apos:",
      alternativas: [
        { letra: "A", texto: "2 anos de efetivo exercicio." },
        { letra: "B", texto: "3 anos de efetivo exercicio." },
        { letra: "C", texto: "5 anos de efetivo exercicio." },
        { letra: "D", texto: "Aprovacao imediata no estagio probatorio de 1 ano." },
      ],
      correta: "B",
      comentario:
        "A estabilidade constitucional exige tres anos de efetivo exercicio em cargo efetivo, com observancia dos requisitos legais de avaliacao.",
    },
    {
      id: "dcap-q3",
      enunciado:
        "Segundo o art. 37, inciso II, a investidura em cargo ou emprego publico depende de:",
      alternativas: [
        { letra: "A", texto: "Indicacao politica para cargos de carreira." },
        { letra: "B", texto: "Aprovacao previa em concurso publico de provas ou de provas e titulos." },
        { letra: "C", texto: "Apenas analise de curriculo e entrevista." },
        { letra: "D", texto: "Tempo de servico prestado como estagiario." },
      ],
      correta: "B",
      comentario:
        "Regra geral de acesso ao servico publico efetivo e concurso publico, mecanismo de igualdade e impessoalidade na selecao.",
    },
    {
      id: "dcap-q4",
      enunciado: "Sobre acumulacao de cargos publicos (art. 37, XVI), a regra geral e que:",
      alternativas: [
        { letra: "A", texto: "E permitida a acumulacao de ate tres cargos quaisquer." },
        {
          letra: "B",
          texto: "E vedada a acumulacao remunerada, salvo excecoes constitucionais e compatibilidade de horarios.",
        },
        { letra: "C", texto: "O servidor pode acumular quantos cargos quiser, desde que seja eficiente." },
        { letra: "D", texto: "A vedacao nao se aplica a empregos em empresas publicas." },
      ],
      correta: "B",
      comentario:
        "A CF veda acumulacao remunerada como regra, admitindo hipoteses restritas (como dois cargos de professor), sempre com compatibilidade de horarios.",
    },
    {
      id: "dcap-q5",
      enunciado:
        "O principio que determina busca pelo melhor resultado com racionalidade de recursos e reducao de desperdicios e o da:",
      alternativas: [
        { letra: "A", texto: "Legalidade." },
        { letra: "B", texto: "Eficiencia." },
        { letra: "C", texto: "Publicidade." },
        { letra: "D", texto: "Autocracia." },
      ],
      correta: "B",
      comentario:
        "Eficiencia impõe qualidade na prestacao do servico publico, com produtividade e economicidade administrativa.",
    },
  ],
  gabaritoComentado: [
    "1) C - Moralidade traduz exigencia de etica, boa-fe e lealdade institucional.",
    "2) B - Art. 41: estabilidade apos tres anos de efetivo exercicio.",
    "3) B - Art. 37, II: investidura depende de concurso publico, ressalvadas excecoes constitucionais.",
    "4) B - Regra e vedacao de acumulacao remunerada; excecoes sao taxativas na CF.",
    "5) B - Eficiencia exige melhor resultado com menor desperdicio de recursos.",
  ],
  artigosTema: [
    {
      artigo: "Art. 37 da Constituicao Federal",
      leiSeca:
        "A administracao publica direta e indireta de qualquer dos Poderes da Uniao, dos Estados, do Distrito Federal e dos Municipios obedecera aos principios de legalidade, impessoalidade, moralidade, publicidade e eficiencia.",
      interpretacaoExemplo:
        "Interpretacao: o caput do art. 37 fixa os principios LIMPE como parametro obrigatorio de validade dos atos administrativos. Exemplo: promocao pessoal de autoridade em publicidade oficial viola impessoalidade e moralidade.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art37",
    },
    {
      artigo: "Art. 38 da Constituicao Federal",
      leiSeca:
        "Ao servidor publico da administracao direta, autarquica e fundacional, no exercicio de mandato eletivo, aplicam-se as regras constitucionais sobre afastamento, remuneracao e compatibilidade de horarios.",
      interpretacaoExemplo:
        "Interpretacao: o dispositivo ajusta a relacao entre cargo efetivo e mandato politico, preservando funcionalidade administrativa e representacao democratica. Exemplo: professor eleito vereador pode acumular funcoes se houver compatibilidade de horarios.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art38",
    },
    {
      artigo: "Art. 39 da Constituicao Federal",
      leiSeca:
        "A Uniao, os Estados, o Distrito Federal e os Municipios instituirao conselho de politica de administracao e remuneracao de pessoal e observarao regras de regime juridico e carreira nos termos constitucionais.",
      interpretacaoExemplo:
        "Interpretacao: o art. 39 organiza a politica de pessoal e remuneração, vinculando gestao de carreira a criterios institucionais. Exemplo: estruturacao de plano de carreira para desenvolvimento funcional de servidores.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art39",
    },
    {
      artigo: "Art. 40 da Constituicao Federal",
      leiSeca:
        "Aos servidores titulares de cargos efetivos da Uniao, Estados, Distrito Federal e Municipios e assegurado regime proprio de previdencia social, de carater contributivo e solidario, mediante contribuicao do ente publico, dos servidores ativos, aposentados e pensionistas.",
      interpretacaoExemplo:
        "Interpretacao: o regime proprio de previdencia dos servidores efetivos exige contribuicao e observa regras constitucionais de aposentadoria. Exemplo: concessao de aposentadoria depende de requisitos de idade e tempo de contribuicao.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art40",
    },
    {
      artigo: "Art. 41 da Constituicao Federal",
      leiSeca:
        "Sao estaveis apos tres anos de efetivo exercicio os servidores nomeados para cargo de provimento efetivo em virtude de concurso publico.",
      interpretacaoExemplo:
        "Interpretacao: estabilidade protege independencia funcional e reduz demissoes arbitrarias, sem eliminar responsabilidade administrativa. Exemplo: servidor estavel so perde o cargo nas hipoteses constitucionais (sentenca judicial, PAD ou avaliacao na forma da lei).",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art41",
    },
  ],
};

const THEME_DIREITO_PROCESSUAL_CIVIL_JURISDICAO_COMPETENCIA: ThemeContent = {
  id: "dpc-jurisdicao-competencia",
  titulo: "Jurisdicao e competencia",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Jurisdicao e o poder estatal de aplicar o Direito ao caso concreto e solucionar conflitos com definitividade. Competencia e a medida da jurisdicao atribuida a cada orgao jurisdicional, distribuindo quem julga o que, onde e em quais limites. Em sintese: jurisdicao e o poder de julgar; competencia e a divisao tecnica desse poder.",
  diaADia: [
    "Organizar o sistema de justica para evitar sobreposicao de funcoes e decisoes conflitantes.",
    "Garantir o principio do juiz natural, impedindo escolha arbitraria do julgador.",
    "Definir foro adequado para processamento da causa e assegurar contraditorio efetivo.",
    "Evitar nulidades por julgamento fora dos limites legais de competencia.",
  ],
  exemploTexto:
    "A jurisdicao permite que o Estado resolva uma cobranca judicial. A competencia define que, em regra, a acao deve tramitar no foro do domicilio do reu e perante o juizo civel competente.",
  exemploCompreensao:
    "Compreensao: todos os juizes exercem jurisdicao, mas cada um atua em faixa especifica de competencia material, funcional e territorial.",
  exemploInterpretacao:
    "Interpretacao: quando um juizo decide fora da competencia legal, surge vicio processual que pode levar a anulacao de atos, conforme o regime de incompetencia aplicavel.",
  textoBaseQuestoes:
    "No CPC, a jurisdicao civil e exercida por juizes e tribunais em todo o territorio nacional. A competencia organiza essa atuacao e, como regra territorial, a acao de direito pessoal e proposta no domicilio do reu (art. 46).",
  questoes: [
    {
      id: "dpcjc-q1",
      enunciado:
        "No que diz respeito a jurisdicao e competencia, assinale a alternativa correta de acordo com o Codigo de Processo Civil:",
      alternativas: [
        { letra: "A", texto: "A jurisdicao civil e exercida apenas por juizes de primeira instancia." },
        { letra: "B", texto: "A competencia e a medida da jurisdicao, dividindo o trabalho entre os orgaos judiciarios." },
        { letra: "C", texto: "As partes podem, em qualquer caso, escolher livremente o juiz da causa." },
        { letra: "D", texto: "A jurisdicao e fracionada, enquanto a competencia e una e indivisivel." },
      ],
      correta: "B",
      comentario:
        "A competencia delimita o exercicio da jurisdicao entre os orgaos jurisdicionais. A jurisdicao e funcao estatal una, exercida por juizes e tribunais.",
    },
    {
      id: "dpcjc-q2",
      enunciado: "De acordo com a regra geral do art. 46 do CPC, as acoes fundadas em direito pessoal devem ser propostas, em regra, no:",
      alternativas: [
        { letra: "A", texto: "Foro de domicilio do autor." },
        { letra: "B", texto: "Local de celebracao do contrato, obrigatoriamente." },
        { letra: "C", texto: "Foro de domicilio do reu." },
        { letra: "D", texto: "Distrito Federal, por concentrar jurisdicao nacional." },
      ],
      correta: "C",
      comentario:
        "O art. 46 estabelece como regra geral o foro do domicilio do reu para acoes fundadas em direito pessoal e direito real sobre bens moveis.",
    },
    {
      id: "dpcjc-q3",
      enunciado: "Sobre jurisdicao, e correto afirmar que se trata de funcao estatal destinada a:",
      alternativas: [
        { letra: "A", texto: "Criar leis novas para cada caso concreto." },
        { letra: "B", texto: "Substituir a vontade das partes pela vontade da lei na resolucao definitiva de conflitos." },
        { letra: "C", texto: "Prestar consultoria juridica gratuita para empresas privadas." },
        { letra: "D", texto: "Organizar exclusivamente o processo eleitoral municipal." },
      ],
      correta: "B",
      comentario:
        "A jurisdicao realiza a composicao de conflitos pela aplicacao do Direito, com decisao dotada de imperatividade e apta a estabilizacao.",
    },
    {
      id: "dpcjc-q4",
      enunciado:
        "Quando juiz atua em processo que deveria tramitar em outra vara especializada (ex.: vara criminal julgando divorcio), ha problema de:",
      alternativas: [
        { letra: "A", texto: "Falta de jurisdicao." },
        { letra: "B", texto: "Excesso de prazo." },
        { letra: "C", texto: "Incompetencia." },
        { letra: "D", texto: "Revelia." },
      ],
      correta: "C",
      comentario:
        "O vicio e de competencia, pois houve extrapolacao dos limites materiais/funcionais do orgao jurisdicional competente.",
    },
    {
      id: "dpcjc-q5",
      enunciado: "Segundo o CPC, sobre o juizo arbitral no ambito civel, e correto afirmar que:",
      alternativas: [
        { letra: "A", texto: "E proibido no ordenamento juridico brasileiro." },
        { letra: "B", texto: "E permitido apenas para causas penais." },
        { letra: "C", texto: "Constitui ressalva legal admitida para causas civeis, nos termos da lei." },
        { letra: "D", texto: "Depende de autorizacao expressa do Presidente da Republica." },
      ],
      correta: "C",
      comentario:
        "O art. 42 ressalva o direito das partes de instituir juizo arbitral na forma da lei, no ambito das causas civeis arbitráveis.",
    },
  ],
  gabaritoComentado: [
    "1) B - Competencia e a medida da jurisdicao e distribui o exercicio da funcao jurisdicional.",
    "2) C - Regra geral do art. 46: foro do domicilio do reu.",
    "3) B - Jurisdicao substitui a vontade das partes pela vontade da lei para solucionar conflito.",
    "4) C - Julgamento fora da vara competente caracteriza incompetencia.",
    "5) C - O CPC admite juizo arbitral como ressalva legal em materia civel arbitrável.",
  ],
  artigosTema: [
    {
      artigo: "Art. 42 do Codigo de Processo Civil",
      leiSeca:
        "As causas civeis serao processadas e decididas pelo juiz nos limites de sua competencia, ressalvado as partes o direito de instituir juizo arbitral, na forma da lei.",
      interpretacaoExemplo:
        "Interpretacao: o dispositivo vincula o exercicio da jurisdicao aos limites de competencia e reconhece a arbitragem como via permitida em hipoteses legais. Exemplo: litigio contratual patrimonial pode ser deslocado para arbitragem quando houver convencao arbitral valida.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art42",
    },
    {
      artigo: "Art. 46 do Codigo de Processo Civil",
      leiSeca:
        "A acao fundada em direito pessoal ou em direito real sobre bens moveis sera proposta, em regra, no foro de domicilio do reu.",
      interpretacaoExemplo:
        "Interpretacao: a regra territorial prioriza o foro do reu para facilitar defesa e reduzir desequilibrio processual. Exemplo: cobranca de emprestimo contra reu domiciliado em Campinas deve ser ajuizada, em regra, naquele foro.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art46",
    },
  ],
};

const THEME_DIREITO_PROCESSUAL_CIVIL_PRINCIPIOS: ThemeContent = {
  id: "dpc-principios-processo-civil",
  titulo: "Principios do processo civil",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Os principios do processo civil sao diretrizes estruturantes que orientam a aplicacao das normas processuais e asseguram equilibrio entre as partes, racionalidade procedimental e legitimidade da decisao judicial. Quando ha duvida interpretativa, os principios funcionam como criterio de leitura do CPC e de controle da atividade jurisdicional.",
  diaADia: [
    "Orientar o juiz para evitar arbitrariedade e garantir decisao fundamentada, coerente e previsivel.",
    "Assegurar igualdade de tratamento entre as partes, com contraditorio efetivo e possibilidade real de participacao.",
    "Promover eficiencia processual sem sacrificar garantias, priorizando solucao de merito sempre que possivel.",
    "Estimular cooperacao, boa-fe e autocomposicao para reduzir litigiosidade desnecessaria.",
  ],
  exemploTexto:
    "Se o juiz pretende decidir com base em argumento nao debatido pelas partes, deve antes abrir vista para manifestacao. Essa exigencia concretiza contraditorio e vedacao de decisao-surpresa.",
  exemploCompreensao:
    "Compreensao: principios processuais nao sao enfeite teorico; eles vinculam conduta de juiz, advogados e partes.",
  exemploInterpretacao:
    "Interpretacao: no CPC/2015, o processo deve buscar resultado justo e util, com foco no merito e com dever de lealdade processual de todos os participantes.",
  textoBaseQuestoes:
    "O CPC estabelece principios como boa-fe (art. 5o), contraditorio substancial e vedacao de decisao-surpresa (art. 9o), publicidade e fundamentacao das decisoes (art. 11), primazia do julgamento de merito e cooperacao para autocomposicao. Em prova, a Vunesp costuma cobrar a aplicacao pratica desses comandos.",
  questoes: [
    {
      id: "dpcp-q1",
      enunciado: "Sobre os deveres das partes e demais sujeitos processuais, o CPC estabelece que quem participa do processo deve comportar-se conforme a:",
      alternativas: [
        { letra: "A", texto: "Vontade da parte contraria." },
        { letra: "B", texto: "Boa-fe." },
        { letra: "C", texto: "Celeridade absoluta, com desconsideracao de garantias." },
        { letra: "D", texto: "Conveniencia pessoal do magistrado." },
      ],
      correta: "B",
      comentario:
        "Art. 5o do CPC: todos os participantes devem agir com boa-fe processual, vedando condutas desleais e artificios protelatorios.",
    },
    {
      id: "dpcp-q2",
      enunciado: "O principio que impede decisao sem oportunidade previa de manifestacao das partes e conhecido como:",
      alternativas: [
        { letra: "A", texto: "Principio da nao-surpresa (contraditorio substancial)." },
        { letra: "B", texto: "Principio da causalidade." },
        { letra: "C", texto: "Principio da identidade fisica." },
        { letra: "D", texto: "Principio da publicidade restrita." },
      ],
      correta: "A",
      comentario:
        "Art. 9o do CPC: nao se profere decisao contra parte sem previa oitiva, ressalvadas hipoteses legais especificas de tutela urgente e evidencia.",
    },
    {
      id: "dpcp-q3",
      enunciado: "De acordo com o art. 11 do CPC, os julgamentos do Poder Judiciario serao:",
      alternativas: [
        { letra: "A", texto: "Secretos por regra, para proteger as partes." },
        { letra: "B", texto: "Exclusivamente escritos, sem publicidade." },
        { letra: "C", texto: "Publicos, com decisoes fundamentadas." },
        { letra: "D", texto: "Dispensados de motivacao quando houver consenso social." },
      ],
      correta: "C",
      comentario:
        "Publicidade e fundamentacao sao exigencias de legitimidade e controle da atividade jurisdicional.",
    },
    {
      id: "dpcp-q4",
      enunciado: "A primazia do julgamento de merito significa que o juiz deve:",
      alternativas: [
        { letra: "A", texto: "Extinguir imediatamente o processo por qualquer defeito formal." },
        {
          letra: "B",
          texto: "Priorizar, quando possivel, a solucao do conflito principal, saneando vicios processuais corrigiveis.",
        },
        { letra: "C", texto: "Julgar em favor de quem ajuizou a acao primeiro." },
        { letra: "D", texto: "Afastar a lei para decidir apenas por equidade subjetiva." },
      ],
      correta: "B",
      comentario:
        "O CPC privilegia resolucao de merito e aproveitamento dos atos processuais, evitando extincoes prematuras por formalismo excessivo.",
    },
    {
      id: "dpcp-q5",
      enunciado: "Quando o juiz estimula composicao amigavel e auxilia as partes na construcao de acordo, concretiza-se o principio da:",
      alternativas: [
        { letra: "A", texto: "Cooperacao e fomento a autocomposicao." },
        { letra: "B", texto: "Inercia jurisdicional absoluta." },
        { letra: "C", texto: "Hierarquia judiciaria vertical." },
        { letra: "D", texto: "Unirrecorribilidade." },
      ],
      correta: "A",
      comentario:
        "O modelo cooperativo do CPC incentiva solucao consensual e compartilhamento responsavel de deveres processuais.",
    },
  ],
  gabaritoComentado: [
    "1) B - O art. 5o do CPC impõe boa-fe objetiva a todos os participantes do processo.",
    "2) A - O contraditorio substancial veda decisao surpresa e assegura participacao efetiva.",
    "3) C - Art. 11: julgamentos publicos e decisoes fundamentadas.",
    "4) B - Primazia do merito orienta saneamento de vicios e evitacao de extincoes inutilmente formais.",
    "5) A - Cooperacao e autocomposicao integram o desenho procedimental do CPC/2015.",
  ],
  artigosTema: [
    {
      artigo: "Art. 5o do Codigo de Processo Civil",
      leiSeca: "Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-fe.",
      interpretacaoExemplo:
        "Interpretacao: boa-fe processual exige lealdade, transparência e vedacao de condutas contraditorias. Exemplo: parte que altera dolosamente a verdade dos fatos pode ser sancionada por litigancia de ma-fe.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art5",
    },
    {
      artigo: "Art. 9o do Codigo de Processo Civil",
      leiSeca: "Nao se proferira decisao contra uma das partes sem que ela seja previamente ouvida.",
      interpretacaoExemplo:
        "Interpretacao: o contraditorio impede surpresa decisoria e garante direito de influencia na formacao do convencimento judicial. Exemplo: antes de indeferir pedido por fundamento novo, o juiz deve abrir prazo para manifestacao.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art9",
    },
    {
      artigo: "Art. 11 do Codigo de Processo Civil",
      leiSeca: "Todos os julgamentos dos orgaos do Poder Judiciario serao publicos, e fundamentadas todas as decisoes, sob pena de nulidade.",
      interpretacaoExemplo:
        "Interpretacao: publicidade e fundamentacao viabilizam controle social e recursal da decisao. Exemplo: sentenca sem motivacao adequada pode ser anulada por violar dever constitucional-processual.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art11",
    },
  ],
};

const THEME_DIREITO_PROCESSUAL_CIVIL_SUJEITOS_PROCESSO: ThemeContent = {
  id: "dpc-sujeitos-processo",
  titulo: "Sujeitos do processo",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Sujeitos do processo sao todas as pessoas, orgaos e agentes que participam da relacao processual. Nao se limitam ao autor e ao reu: incluem juiz, auxiliares da justica, ministerio publico e demais participantes com funcao juridicamente relevante. Em sintese, sao os protagonistas e colaboradores do processo civil.",
  diaADia: [
    "Definir direitos, deveres, poderes e responsabilidades de cada participante do processo.",
    "Assegurar contraditorio, ampla participacao e imparcialidade judicial para decisao valida.",
    "Evitar nulidades, porque cada sujeito processual deve atuar dentro de sua funcao legal.",
    "Garantir que incapazes tenham representacao ou assistencia adequada em juizo.",
  ],
  exemploTexto:
    "Em uma acao de cobranca, Joao ajuiza a demanda (autor), Maria e citada para responder (reu), o juiz decide, um perito pode apurar valores tecnicos e o Ministerio Publico atua quando houver interesse de incapaz.",
  exemploCompreensao:
    "Compreensao: autor e reu sao sujeitos principais; juiz e sujeito essencial; perito, oficial de justica e escrivania sao sujeitos auxiliares.",
  exemploInterpretacao:
    "Interpretacao: a correta identificacao dos sujeitos do processo evita vicios processuais e preserva a legitimidade da decisao judicial.",
  textoBaseQuestoes:
    "No processo civil, capacidade processual, legitimidade e representacao sao elementos centrais para validade dos atos. O art. 70 do CPC estabelece que toda pessoa no exercicio de seus direitos tem capacidade para estar em juizo, sendo os incapazes representados ou assistidos na forma da lei.",
  questoes: [
    {
      id: "dpcs-q1",
      enunciado: "Nos termos do CPC, a capacidade para estar em juizo e conferida a:",
      alternativas: [
        { letra: "A", texto: "Apenas pessoas fisicas maiores de 21 anos." },
        { letra: "B", texto: "Toda pessoa que se encontre no exercicio de seus direitos." },
        { letra: "C", texto: "Somente quem possui advogado constituido." },
        { letra: "D", texto: "Apenas brasileiros natos." },
      ],
      correta: "B",
      comentario:
        "Correta literal do art. 70 do CPC: capacidade para estar em juizo decorre do exercicio dos direitos.",
    },
    {
      id: "dpcs-q2",
      enunciado: "Quando um incapaz (ex.: menor de idade) litiga em juizo, ele deve ser:",
      alternativas: [
        { letra: "A", texto: "Impedido de litigar ate atingir maioridade." },
        { letra: "B", texto: "Representado ou assistido por seus pais, tutores ou curadores." },
        { letra: "C", texto: "Julgado diretamente pelo Ministerio Publico, sem juiz." },
        { letra: "D", texto: "Dispensado de produzir provas no processo." },
      ],
      correta: "B",
      comentario:
        "Incapazes nao ficam excluidos do Judiciario: atuam em juizo por representacao ou assistencia, conforme o regime de capacidade civil-processual.",
    },
    {
      id: "dpcs-q3",
      enunciado: "Assinale a alternativa que apresenta sujeito auxiliar da justica:",
      alternativas: [
        { letra: "A", texto: "Reu." },
        { letra: "B", texto: "Autor." },
        { letra: "C", texto: "Perito." },
        { letra: "D", texto: "Parte reconvinte." },
      ],
      correta: "C",
      comentario:
        "Perito e auxiliar tecnico da justica. Autor, reu e parte reconvinte sao sujeitos principais da relacao processual.",
    },
    {
      id: "dpcs-q4",
      enunciado: "De acordo com o CPC, entre os deveres das partes e de seus procuradores esta:",
      alternativas: [
        { letra: "A", texto: "Expor os fatos em juizo conforme a verdade." },
        { letra: "B", texto: "Criar dificuldades para cumprimento de decisao judicial." },
        { letra: "C", texto: "Produzir prova fraudulenta para obter vantagem processual." },
        { letra: "D", texto: "Atuar com deslealdade para acelerar o rito." },
      ],
      correta: "A",
      comentario:
        "Lealdade e boa-fe processual impõem dever de veracidade e vedam comportamentos abusivos, protelatorios ou fraudulentos.",
    },
    {
      id: "dpcs-q5",
      enunciado: "No processo civil, o juiz e sujeito processual que atua de forma:",
      alternativas: [
        { letra: "A", texto: "Parcial, para proteger sempre o lado mais fraco." },
        { letra: "B", texto: "Imparcial, exercendo jurisdicao estatal para resolver o conflito." },
        { letra: "C", texto: "Subordinada a vontade exclusiva do autor." },
        { letra: "D", texto: "Consultiva, sem poder de decisao final." },
      ],
      correta: "B",
      comentario:
        "A imparcialidade judicial e pressuposto de validade do processo e do principio do juiz natural.",
    },
  ],
  gabaritoComentado: [
    "1) B - Art. 70 do CPC: toda pessoa no exercicio de seus direitos tem capacidade para estar em juizo.",
    "2) B - Incapaz atua por representacao ou assistencia legal.",
    "3) C - Perito e auxiliar da justica.",
    "4) A - Expor os fatos conforme a verdade e dever processual das partes e procuradores.",
    "5) B - Juiz atua com imparcialidade no exercicio da jurisdicao.",
  ],
  artigosTema: [
    {
      artigo: "Art. 70 do Codigo de Processo Civil",
      leiSeca: "Toda pessoa que se encontre no exercicio de seus direitos tem capacidade para estar em juizo.",
      interpretacaoExemplo:
        "Interpretacao: a regra estabelece capacidade processual geral para quem possui exercicio de direitos. Exemplo: adulto capaz pode propor acao em nome proprio sem representacao.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art70",
    },
    {
      artigo: "Art. 71 do Codigo de Processo Civil",
      leiSeca: "O incapaz sera representado ou assistido por seus pais, por tutor ou por curador, na forma da lei.",
      interpretacaoExemplo:
        "Interpretacao: incapacidade nao impede acesso a justica; apenas exige forma de atuacao adequada. Exemplo: menor de idade em acao de alimentos e representado por genitor.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art71",
    },
    {
      artigo: "Art. 77 do Codigo de Processo Civil",
      leiSeca:
        "Alem de outros previstos neste Codigo, sao deveres das partes, de seus procuradores e de todos aqueles que de qualquer forma participem do processo expor os fatos em juizo conforme a verdade e nao formular pretensao ou defesa cientes de que sao destituidas de fundamento.",
      interpretacaoExemplo:
        "Interpretacao: o artigo explicita deveres de lealdade e veracidade, com possibilidade de sancoes processuais em caso de abuso. Exemplo: alteracao dolosa da verdade pode ensejar multa e responsabilidade por litigancia de ma-fe.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art77",
    },
  ],
};

const THEME_DIREITO_PROCESSUAL_CIVIL_ATOS_PROCESSUAIS: ThemeContent = {
  id: "dpc-atos-processuais",
  titulo: "Atos processuais",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Atos processuais sao todos os comportamentos praticados no curso do processo por juiz, partes, advogados, ministerio publico, auxiliares da justica e terceiros, desde que produzam efeitos juridicos no procedimento. Em linguagem simples, se o processo e um caminho, cada peticao, despacho, citacao, contestacao, decisao e intimacao e um passo juridico desse caminho.",
  diaADia: [
    "Organizar o procedimento e garantir previsibilidade para todos os participantes.",
    "Assegurar contraditorio, publicidade e seguranca juridica na marcha processual.",
    "Permitir controle de prazos e validade dos atos, evitando nulidades desnecessarias.",
    "Viabilizar a solucao de merito com respeito ao devido processo legal.",
  ],
  exemploTexto:
    "Em uma acao contra empresa de telefonia, o autor protocola peticao inicial, o juiz determina a citacao, a empresa apresenta contestacao e o magistrado decide pedidos de prova. Cada etapa constitui ato processual relevante.",
  exemploCompreensao:
    "Compreensao: peticao inicial, citacao e contestacao sao atos processuais tipicos previstos no CPC.",
  exemploInterpretacao:
    "Interpretacao: sem encadeamento valido dos atos, o processo perde regularidade e a decisao final pode ser anulada.",
  textoBaseQuestoes:
    "No CPC, os atos processuais seguem logica de finalidade e aproveitamento. O art. 188 estabelece que, salvo exigencia legal expressa, nao ha forma unica obrigatoria para o ato, sendo valido quando alcanca sua finalidade essencial. Essa diretriz concretiza a instrumentalidade das formas.",
  questoes: [
    {
      id: "dpca-q1",
      enunciado: "De acordo com o Codigo de Processo Civil, os atos e termos processuais:",
      alternativas: [
        { letra: "A", texto: "Devem sempre obedecer forma rigida, sob nulidade absoluta automatica." },
        { letra: "B", texto: "Sao necessariamente sigilosos para preservar interesse das partes." },
        {
          letra: "C",
          texto: "Independem de forma determinada, salvo exigencia legal expressa, sendo validos se atingirem a finalidade essencial.",
        },
        { letra: "D", texto: "So podem ser praticados fisicamente no forum, sem uso de meio eletronico." },
      ],
      correta: "C",
      comentario:
        "E a literalidade do art. 188 do CPC: prevalece a finalidade do ato, ressalvadas formas legalmente exigidas.",
    },
    {
      id: "dpca-q2",
      enunciado: "Pelo principio da instrumentalidade das formas, ato praticado de modo diverso do previsto sera:",
      alternativas: [
        { letra: "A", texto: "Sempre inexistente, sem possibilidade de aproveitamento." },
        { letra: "B", texto: "Valido quando atingir sua finalidade essencial e nao causar prejuizo relevante." },
        { letra: "C", texto: "Automaticamente nulo, extinguindo o processo sem merito." },
        { letra: "D", texto: "Aceito apenas se houver concordancia expressa da parte contraria." },
      ],
      correta: "B",
      comentario:
        "A forma e instrumento, nao fim em si mesma. O foco e utilidade processual do ato e preservacao de garantias.",
    },
    {
      id: "dpca-q3",
      enunciado: "Quanto ao tempo dos atos processuais, o CPC fixa, em regra, realizacao de atos externos em dias uteis, das:",
      alternativas: [
        { letra: "A", texto: "08h as 18h." },
        { letra: "B", texto: "06h as 20h." },
        { letra: "C", texto: "09h as 19h." },
        { letra: "D", texto: "07h as 21h." },
      ],
      correta: "B",
      comentario:
        "Conforme art. 212 do CPC, os atos processuais realizam-se em dias uteis, de 6 as 20 horas, com ressalvas legais.",
    },
    {
      id: "dpca-q4",
      enunciado: "Quando a lei for omissa quanto ao prazo para a parte praticar ato processual, aplica-se prazo de:",
      alternativas: [
        { letra: "A", texto: "5 dias." },
        { letra: "B", texto: "10 dias." },
        { letra: "C", texto: "15 dias." },
        { letra: "D", texto: "30 dias." },
      ],
      correta: "A",
      comentario: "Art. 218, paragrafo 3o, CPC: inexistindo prazo legal ou judicial, o prazo para a parte e de 5 dias.",
    },
    {
      id: "dpca-q5",
      enunciado: "Sobre publicidade dos atos processuais, assinale a afirmativa correta:",
      alternativas: [
        { letra: "A", texto: "Os atos sao sempre secretos, independentemente da natureza da causa." },
        {
          letra: "B",
          texto: "A regra e publicidade, podendo haver restricao em segredo de justica nas hipoteses legais, como intimidade e direito de familia.",
        },
        { letra: "C", texto: "A consulta aos autos e exclusiva de magistrados e membros do ministerio publico." },
        { letra: "D", texto: "A publicidade depende de autorizacao expressa do tribunal em cada processo." },
      ],
      correta: "B",
      comentario:
        "O CPC adota publicidade como regra e segredo de justica como excecao legalmente prevista, inclusive para proteger intimidade.",
    },
  ],
  gabaritoComentado: [
    "1) C - Art. 188 do CPC: atos independem de forma determinada, salvo exigencia legal expressa.",
    "2) B - Instrumentalidade das formas: aproveitamento do ato quando cumprida a finalidade essencial.",
    "3) B - Art. 212 do CPC: dias uteis, das 6h as 20h.",
    "4) A - Art. 218, paragrafo 3o: prazo supletivo de 5 dias.",
    "5) B - Publicidade e regra; segredo de justica e excecao nos casos legais.",
  ],
  artigosTema: [
    {
      artigo: "Art. 188 do Codigo de Processo Civil",
      leiSeca:
        "Os atos e os termos processuais independem de forma determinada, salvo quando a lei expressamente a exigir, considerando-se validos os que, realizados de outro modo, lhe preencham a finalidade essencial.",
      interpretacaoExemplo:
        "Interpretacao: prevalece a finalidade do ato sobre formalismo excessivo. Exemplo: intimacao com pequena irregularidade formal pode ser aproveitada se a parte teve ciencia efetiva e exerceu contraditorio.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art188",
    },
    {
      artigo: "Art. 189 do Codigo de Processo Civil",
      leiSeca:
        "Os atos processuais sao publicos, todavia tramitam em segredo de justica os processos em que o exija o interesse publico ou social e os que versem sobre direito de familia, intimidade e demais hipoteses legais.",
      interpretacaoExemplo:
        "Interpretacao: transparência e regra do processo civil, mas a lei protege dados sensiveis. Exemplo: acao de guarda de menor tramita em segredo para resguardar intimidade da familia.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art189",
    },
    {
      artigo: "Art. 212 do Codigo de Processo Civil",
      leiSeca: "Os atos processuais serao realizados em dias uteis, das 6 (seis) as 20 (vinte) horas.",
      interpretacaoExemplo:
        "Interpretacao: o CPC padroniza janela temporal para pratica dos atos, com excecoes legais para assegurar efetividade. Exemplo: citacao urgente pode ocorrer em circunstancias excepcionais autorizadas pela lei.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art212",
    },
    {
      artigo: "Art. 218, paragrafo 3o, do Codigo de Processo Civil",
      leiSeca: "Inexistindo preceito legal ou prazo determinado pelo juiz, sera de 5 (cinco) dias o prazo para a pratica de ato processual a cargo da parte.",
      interpretacaoExemplo:
        "Interpretacao: a regra supletiva impede lacunas e garante previsibilidade procedimental. Exemplo: se o juiz abrir vista sem fixar prazo, aplica-se automaticamente o prazo legal de 5 dias.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art218",
    },
  ],
};

const THEME_DIREITO_PROCESSUAL_CIVIL_PETICAO_INICIAL_PROCEDIMENTOS: ThemeContent = {
  id: "dpc-peticao-inicial-procedimentos",
  titulo: "Peticao inicial e procedimentos",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "A peticao inicial e o ato introdutorio do processo civil. Por meio dela, o autor provoca a jurisdicao, apresenta os fatos, fundamentos juridicos e pedidos, delimita o objeto litigioso e inaugura o procedimento. Sem peticao inicial apta, o juiz nao pode desenvolver validamente a relacao processual.",
  diaADia: [
    "Definir os limites objetivos e subjetivos da demanda, delimitando o que sera julgado.",
    "Permitir controle de admissibilidade, saneamento de defeitos e regular instauracao do contraditorio.",
    "Viabilizar citacao valida do reu e desenvolvimento regular do procedimento comum.",
    "Assegurar previsibilidade processual com narrativa fatico-juridica completa e pedidos determinados.",
  ],
  exemploTexto:
    "Em acao por defeito de geladeira, o autor protocola peticao inicial com prova da compra, relata a negativa de troca, pede substituicao do produto e indenizacao, indica valor da causa e manifesta interesse (ou desinteresse) em audiencia de conciliacao.",
  exemploCompreensao:
    "Compreensao: a peticao inicial exige checklist legal minimo (juizo, partes, fatos e fundamentos, pedido, valor da causa, provas e opcao sobre conciliacao).",
  exemploInterpretacao:
    "Interpretacao: se faltar requisito essencial, o juiz deve abrir prazo para emenda (art. 321), priorizando saneamento e julgamento de merito, em vez de extinguir de imediato.",
  textoBaseQuestoes:
    "Os arts. 319 e 320 do CPC disciplinam requisitos e documentos da peticao inicial. O art. 321 determina emenda em 15 dias quando houver defeitos. A peticao delimita causa de pedir e pedido, fixa contraditorio e orienta a atividade jurisdicional.",
  questoes: [
    {
      id: "dpcpi-q1",
      enunciado:
        "De acordo com o Codigo de Processo Civil, a peticao inicial indicara, dentre outros requisitos, a opcao do autor pela realizacao ou nao de:",
      alternativas: [
        { letra: "A", texto: "Pericia tecnica imediata." },
        { letra: "B", texto: "Audiencia de instrucao e julgamento." },
        { letra: "C", texto: "Prisao preventiva do reu." },
        { letra: "D", texto: "Audiencia de conciliacao ou de mediacao." },
        { letra: "E", texto: "Nomeacao obrigatoria de assistente social." },
      ],
      correta: "D",
      comentario:
        "Art. 319, VII, do CPC: a inicial deve indicar a opcao do autor sobre realizacao de audiencia de conciliacao ou mediacao.",
    },
    {
      id: "dpcpi-q2",
      enunciado:
        "Quando a peticao inicial nao preencher os requisitos dos arts. 319 e 320, o juiz determinara que o autor a emende ou complete no prazo de:",
      alternativas: [
        { letra: "A", texto: "5 dias." },
        { letra: "B", texto: "10 dias." },
        { letra: "C", texto: "15 dias." },
        { letra: "D", texto: "30 dias." },
        { letra: "E", texto: "45 dias." },
      ],
      correta: "C",
      comentario:
        "Art. 321 do CPC: constatado defeito sanavel na inicial, o autor deve ser intimado para emenda em 15 dias.",
    },
    {
      id: "dpcpi-q3",
      enunciado: "Sobre o valor da causa na peticao inicial, assinale a afirmativa correta:",
      alternativas: [
        { letra: "A", texto: "E facultativo em demandas sem pedido imediato de dinheiro." },
        { letra: "B", texto: "Deve constar em toda causa, ainda que nao haja conteudo economico imediato." },
        { letra: "C", texto: "So e exigido se o reu impugnar expressamente." },
        { letra: "D", texto: "Tem funcao exclusiva tributaria, sem efeito processual." },
        { letra: "E", texto: "Pode ser omitido em caso de justica gratuita." },
      ],
      correta: "B",
      comentario:
        "O valor da causa e requisito da inicial (art. 319, V) e possui impactos processuais, inclusive competencia, custas e parametros recursais.",
    },
    {
      id: "dpcpi-q4",
      enunciado:
        "Se o autor nao indicar endereco eletronico do reu na inicial, mas a citacao for viavel por outros meios, o juiz deve:",
      alternativas: [
        { letra: "A", texto: "Indeferir imediatamente a peticao inicial." },
        { letra: "B", texto: "Extinguir o processo sem resolucao de merito." },
        { letra: "C", texto: "Aplicar multa processual automatica ao autor." },
        { letra: "D", texto: "Processar a inicial, pois a citacao util prevalece sobre formalismo esteril." },
        { letra: "E", texto: "Suspender o processo ate localizacao compulsoria do reu." },
      ],
      correta: "D",
      comentario:
        "Art. 319, paragrafos 2o e 3o, CPC: ausencia de informacoes nao impede processamento quando a citacao puder ser realizada e o objetivo processual for preservado.",
    },
    {
      id: "dpcpi-q5",
      enunciado:
        "O requisito da inicial relativo a exposicao dos fatos e fundamentos juridicos do pedido vincula-se, no CPC brasileiro, a qual teoria?",
      alternativas: [
        { letra: "A", texto: "Teoria da substanciacao." },
        { letra: "B", texto: "Teoria da individualizacao pura." },
        { letra: "C", texto: "Teoria do direito abstrato desvinculado dos fatos." },
        { letra: "D", texto: "Teoria da causa unica formal." },
        { letra: "E", texto: "Teoria da presuncao de veracidade inicial." },
      ],
      correta: "A",
      comentario:
        "No modelo da substanciacao, a causa de pedir exige narracao fatico-juridica concreta, nao bastando invocacao abstrata do direito.",
    },
  ],
  gabaritoComentado: [
    "1) D - Art. 319, VII: opcao por audiencia de conciliacao ou mediacao integra os requisitos da inicial.",
    "2) C - Art. 321: prazo de 15 dias para emenda ou complemento da inicial.",
    "3) B - Valor da causa e requisito obrigatorio, mesmo sem proveito economico imediato diretamente quantificavel.",
    "4) D - CPC privilegia utilidade da citacao e saneamento, evitando indeferimento automatico por formalismo sem prejuizo.",
    "5) A - O processo civil brasileiro adota teoria da substanciacao para causa de pedir.",
  ],
  artigosTema: [
    {
      artigo: "Art. 319 do Codigo de Processo Civil",
      leiSeca:
        "A peticao inicial indicara: juizo competente; qualificacao das partes; fatos e fundamentos juridicos; pedido com especificacoes; valor da causa; provas; e opcao por audiencia de conciliacao ou mediacao.",
      interpretacaoExemplo:
        "Interpretacao: o art. 319 funciona como checklist estrutural da inicial. Exemplo: se faltar valor da causa ou qualificacao minima util das partes, o juiz pode determinar emenda para regularizacao.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art319",
    },
    {
      artigo: "Art. 320 do Codigo de Processo Civil",
      leiSeca: "A peticao inicial sera instruida com os documentos indispensaveis a propositura da acao.",
      interpretacaoExemplo:
        "Interpretacao: documento indispensavel e aquele sem o qual nao se consegue sequer avaliar plausibilidade minima da pretensao. Exemplo: em acao fundada em contrato escrito, a juntada do contrato e, em regra, essencial.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art320",
    },
    {
      artigo: "Art. 321 do Codigo de Processo Civil",
      leiSeca:
        "Verificando que a peticao inicial nao preenche os requisitos dos arts. 319 e 320 ou apresenta defeitos capazes de dificultar o julgamento de merito, o juiz determinara que o autor a emende ou complete, no prazo de 15 dias, com indicacao precisa do que deve ser corrigido.",
      interpretacaoExemplo:
        "Interpretacao: o CPC privilegia saneamento e primazia do merito. Exemplo: ausente dado essencial, o juiz intima para emenda; so apos inercia do autor e que pode ocorrer indeferimento da inicial.",
      link: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm#art321",
    },
  ],
};

const THEME_DIREITO_PENAL_PRINCIPIOS: ThemeContent = {
  id: "dp-principios-direito-penal",
  titulo: "Principios do direito penal",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Os principios do Direito Penal funcionam como freios constitucionais e legais ao poder punitivo do Estado. Como a sancao penal pode restringir a liberdade, esses principios estruturam quando, como e com quais limites o Estado pode criminalizar condutas, investigar fatos e aplicar penas.",
  diaADia: [
    "Limitar o poder estatal para impedir criminalizacao arbitraria e punicao sem base legal valida.",
    "Proteger o cidadao com previsibilidade: so e crime o que a lei anterior define como crime.",
    "Orientar a interpretacao judicial com racionalidade, proporcionalidade e humanidade na resposta penal.",
    "Restringir o uso do Direito Penal a situacoes realmente relevantes, preservando intervencao minima.",
  ],
  exemploTexto:
    "Sem o principio da legalidade, o Estado poderia criar crimes retroativos e punir fatos que, no momento da conduta, eram licitos. Com legalidade e anterioridade, isso e vedado.",
  exemploCompreensao:
    "Compreensao: legalidade e anterioridade exigem lei previa para definir crime e pena, impedindo surpresa punitiva.",
  exemploInterpretacao:
    "Interpretacao: a lei penal mais grave nao retroage para prejudicar; ja a lei penal mais benigna pode retroagir para beneficiar o reu.",
  textoBaseQuestoes:
    "No sistema penal brasileiro, os principios da legalidade e da anterioridade (CP, art. 1o; CF, art. 5o, XXXIX) impedem punicao sem lei previa. A intervencao minima orienta o uso subsidiario do Direito Penal, e a insignificancia pode afastar tipicidade material em condutas de dano irrisorio.",
  questoes: [
    {
      id: "dpp-q1",
      enunciado: "Com base no Codigo Penal, assinale a alternativa correta sobre o principio da legalidade:",
      alternativas: [
        { letra: "A", texto: "O juiz pode criar crime por analogia em caso de alta reprovacao social." },
        { letra: "B", texto: "Nao ha crime sem lei anterior que o defina, nem pena sem previa cominacao legal." },
        { letra: "C", texto: "Medida provisoria pode criar crime e pena privativa de liberdade." },
        { letra: "D", texto: "Lei penal mais severa retroage automaticamente para fatos passados." },
        { letra: "E", texto: "Costume social pode substituir exigencia de lei penal formal." },
      ],
      correta: "B",
      comentario:
        "A formula classica do art. 1o do CP e do art. 5o, XXXIX, da CF exige lei anterior para definicao de crime e pena.",
    },
    {
      id: "dpp-q2",
      enunciado:
        "O principio que estabelece atuacao subsidiaria do Direito Penal, somente quando outros ramos nao forem suficientes, e o da:",
      alternativas: [
        { letra: "A", texto: "Intervencao minima." },
        { letra: "B", texto: "Publicidade." },
        { letra: "C", texto: "Continuidade delitiva obrigatoria." },
        { letra: "D", texto: "Taxatividade administrativa." },
        { letra: "E", texto: "Oficialidade absoluta." },
      ],
      correta: "A",
      comentario:
        "A intervencao minima define o Direito Penal como ultima ratio, evitando expansao punitiva desnecessaria.",
    },
    {
      id: "dpp-q3",
      enunciado: "Sobre o principio da anterioridade da lei penal, assinale a alternativa correta:",
      alternativas: [
        { letra: "A", texto: "A lei penal sempre retroage, inclusive para agravar situacao do reu." },
        { letra: "B", texto: "A lei penal nao retroage, salvo para beneficiar o reu." },
        { letra: "C", texto: "Crime hediondo permite retroacao de lei mais gravosa por interesse publico." },
        { letra: "D", texto: "A anterioridade nao se aplica quando houver clamor social." },
        { letra: "E", texto: "A retroatividade depende apenas de decisao administrativa." },
      ],
      correta: "B",
      comentario:
        "Regra constitucional: irretroatividade da lei penal mais severa e retroatividade da lei penal mais benefica.",
    },
    {
      id: "dpp-q4",
      enunciado: "O principio da insignificancia (bagatela), quando reconhecido, produz como efeito principal:",
      alternativas: [
        { letra: "A", texto: "Aumento da pena por desrespeito simbolico ao ordenamento." },
        { letra: "B", texto: "Exclusao da tipicidade material da conduta." },
        { letra: "C", texto: "Substituicao obrigatoria da pena por advertencia formal." },
        { letra: "D", texto: "Condenacao com regime inicial aberto em qualquer caso." },
        { letra: "E", texto: "Perdao judicial automatico para reincidentes." },
      ],
      correta: "B",
      comentario:
        "A insignificancia afasta a relevancia penal material do fato quando o dano e irrisorio e presentes os vetores jurisprudenciais.",
    },
    {
      id: "dpp-q5",
      enunciado:
        "A pratica de conduta que nao era crime no momento do fato, mas foi tipificada dois dias depois, gera qual consequencia juridica?",
      alternativas: [
        { letra: "A", texto: "Punicao integral pela lei nova, pois a lei penal tem efeito imediato absoluto." },
        { letra: "B", texto: "Nao punicao, por incidencia dos principios da legalidade e da anterioridade." },
        { letra: "C", texto: "Punicao com reducao de pena pela metade." },
        { letra: "D", texto: "Punicao apenas se o Ministerio Publico comprovar gravidade concreta." },
        { letra: "E", texto: "Aplicacao de medida de seguranca sem necessidade de tipificacao previa." },
      ],
      correta: "B",
      comentario:
        "Sem lei penal previa que defina o fato como crime, nao ha tipicidade penal valida para condenacao.",
    },
  ],
  gabaritoComentado: [
    "1) B - Formula legal classica do principio da legalidade penal.",
    "2) A - Intervencao minima: Direito Penal como ultima ratio.",
    "3) B - Regra: nao retroage para prejudicar; retroage para beneficiar.",
    "4) B - Insignificancia exclui tipicidade material em hipoteses cabiveis.",
    "5) B - Sem lei anterior, nao ha crime nem pena validos.",
  ],
  artigosTema: [
    {
      artigo: "Art. 1o do Codigo Penal",
      leiSeca:
        "Nao ha crime sem lei anterior que o defina. Nao ha pena sem previa cominacao legal.",
      interpretacaoExemplo:
        "Interpretacao: a criminalizacao e a cominacao de pena dependem de lei formal e previa. Exemplo: conduta socialmente reprovavel, mas sem tipificacao legal anterior, nao admite condenacao penal.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art1",
    },
    {
      artigo: "Art. 5o, inciso XXXIX, da Constituicao Federal",
      leiSeca: "Nao ha crime sem lei anterior que o defina, nem pena sem previa cominacao legal.",
      interpretacaoExemplo:
        "Interpretacao: o principio da legalidade tem estatura constitucional e vincula legislador, juiz e acusacao. Exemplo: vedacao de criacao judicial de tipo penal por analogia in malam partem.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5xxxix",
    },
    {
      artigo: "Art. 5o, inciso XL, da Constituicao Federal",
      leiSeca: "A lei penal nao retroagira, salvo para beneficiar o reu.",
      interpretacaoExemplo:
        "Interpretacao: protege seguranca juridica contra retroacao punitiva e assegura retroatividade benigna. Exemplo: lei posterior que reduz pena pode ser aplicada a fato anterior.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art5xl",
    },
  ],
};

const THEME_DIREITO_PENAL_APLICACAO_LEI_PENAL: ThemeContent = {
  id: "dp-aplicacao-lei-penal",
  titulo: "Aplicacao da lei penal",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Aplicacao da lei penal e o conjunto de regras que define quando, onde e com que alcance a norma penal brasileira incide sobre um fato concreto. O tema organiza a validade da lei no tempo e no espaco, evitando arbitrariedade punitiva e preservando previsibilidade juridica.",
  diaADia: [
    "Garantir seguranca juridica, impedindo punicao por conduta que nao era crime quando praticada.",
    "Delimitar a abrangencia territorial da lei penal brasileira em territorio nacional, embarcacoes e aeronaves.",
    "Definir quando a lei nova beneficia o agente (retroatividade benigna) e quando nao pode prejudica-lo.",
    "Padronizar a analise do momento do crime pela teoria da atividade (acao ou omissao).",
  ],
  exemploTexto:
    "Se uma conduta era licita na data do fato e so depois passou a ser criminalizada, nao existe punicao valida para o fato passado. Em regra, a lei penal mais gravosa nao retroage.",
  exemploCompreensao:
    "Compreensao: a aplicacao da lei penal impõe filtros de tempo (anterioridade), espaco (territorialidade) e beneficio ao reu (retroatividade benigna).",
  exemploInterpretacao:
    "Interpretacao: em abolitio criminis, cessa execucao e efeitos penais da condenacao; em lei mais benigna, admite-se retroacao inclusive apos transito em julgado.",
  textoBaseQuestoes:
    "A aplicacao da lei penal no Brasil parte da legalidade e da anterioridade (CP, art. 1o), disciplina lei penal no tempo (CP, art. 2o), fixa o momento do crime pela teoria da atividade (CP, art. 4o) e adota a territorialidade como regra (CP, art. 5o), com regras especificas para embarcacoes e aeronaves.",
  questoes: [
    {
      id: "dpalp-q1",
      enunciado: "Sobre o principio da anterioridade penal, assinale a alternativa correta:",
      alternativas: [
        { letra: "A", texto: "Pode haver crime sem lei previa, desde que haja forte reprovacao social." },
        { letra: "B", texto: "Lei penal posterior mais gravosa pode retroagir em crimes considerados graves." },
        { letra: "C", texto: "Nao ha crime sem lei anterior que o defina, nem pena sem previa cominacao legal." },
        { letra: "D", texto: "A analogia pode criar tipo penal incriminador quando houver lacuna." },
        { letra: "E", texto: "O costume tem forca para substituir a lei penal formal em qualquer caso." },
      ],
      correta: "C",
      comentario:
        "Art. 1o do CP: consagra legalidade e anterioridade, vedando incriminacao e pena sem lei previa formal.",
    },
    {
      id: "dpalp-q2",
      enunciado: "Se lei nova deixa de considerar determinado fato como crime, a consequencia juridica e:",
      alternativas: [
        { letra: "A", texto: "Beneficia apenas processos sem sentenca." },
        { letra: "B", texto: "Faz cessar execucao e efeitos penais da sentenca condenatoria." },
        { letra: "C", texto: "Mantem a condenacao, alterando apenas o regime inicial." },
        { letra: "D", texto: "Converte pena privativa de liberdade em multa automaticamente." },
        { letra: "E", texto: "Exige indulto presidencial para extincao dos efeitos penais." },
      ],
      correta: "B",
      comentario:
        "Art. 2o, caput, do CP: na abolitio criminis, cessa a execucao e os efeitos penais da condenacao.",
    },
    {
      id: "dpalp-q3",
      enunciado: "Considera-se praticado o crime no momento da:",
      alternativas: [
        { letra: "A", texto: "Acao ou omissao, ainda que outro seja o momento do resultado." },
        { letra: "B", texto: "Consumacao material do resultado naturalistico, exclusivamente." },
        { letra: "C", texto: "Recepcao da denuncia pelo juizo competente." },
        { letra: "D", texto: "Prisao em flagrante do investigado." },
        { letra: "E", texto: "Publicacao da sentenca condenatoria." },
      ],
      correta: "A",
      comentario:
        "Art. 4o do CP adota a teoria da atividade: tempo do crime e o momento da conduta (acao/omissao).",
    },
    {
      id: "dpalp-q4",
      enunciado:
        "A lei penal brasileira aplica-se a crime praticado em embarcacao brasileira mercante, em alto-mar?",
      alternativas: [
        { letra: "A", texto: "Nao, porque alto-mar e area sem incidencia de lei nacional." },
        { letra: "B", texto: "Nao, salvo se a embarcacao for de guerra." },
        {
          letra: "C",
          texto:
            "Sim, embarcacoes brasileiras mercantes ou de propriedade privada em alto-mar sao extensao do territorio nacional para fins penais.",
        },
        { letra: "D", texto: "Sim, mas apenas quando houver autorizacao diplomatica previa." },
        { letra: "E", texto: "Somente se houver tratado bilateral expresso com o pais mais proximo." },
      ],
      correta: "C",
      comentario:
        "Art. 5o, paragrafo 1o, do CP: embarcacoes e aeronaves brasileiras nas condicoes legais sao extensao do territorio nacional.",
    },
    {
      id: "dpalp-q5",
      enunciado: "A lei posterior que, de qualquer modo, favorecer o agente:",
      alternativas: [
        { letra: "A", texto: "Aplica-se retroativamente, inclusive a fatos ja julgados com transito em julgado." },
        { letra: "B", texto: "So se aplica em favor de reu primario sem antecedentes." },
        { letra: "C", texto: "Nao pode retroagir em hipotese alguma." },
        { letra: "D", texto: "Depende de autorizacao judicial discricionaria para cada caso." },
        { letra: "E", texto: "Exige revisao criminal previa para produzir qualquer efeito." },
      ],
      correta: "A",
      comentario:
        "Art. 2o, paragrafo unico, CP: retroatividade da lei penal mais benefica alcanca inclusive condenacoes transitadas em julgado.",
    },
  ],
  gabaritoComentado: [
    "1) C - Formula legal da legalidade/anterioridade no art. 1o do CP.",
    "2) B - Abolitio criminis extingue execucao e efeitos penais da condenacao.",
    "3) A - Tempo do crime segue teoria da atividade (art. 4o, CP).",
    "4) C - Territorialidade com extensao legal a embarcacoes/aeronaves brasileiras (art. 5o, paragrafo 1o, CP).",
    "5) A - Lei penal mais benigna retroage mesmo apos transito em julgado.",
  ],
  artigosTema: [
    {
      artigo: "Art. 1o do Codigo Penal",
      leiSeca:
        "Nao ha crime sem lei anterior que o defina. Nao ha pena sem previa cominacao legal.",
      interpretacaoExemplo:
        "Interpretacao: a incriminacao depende de lei formal previa. Exemplo: conduta socialmente reprovavel sem tipo penal nao permite condenacao.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art1",
    },
    {
      artigo: "Art. 2o do Codigo Penal",
      leiSeca:
        "Ninguem pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execucao e os efeitos penais da sentenca condenatoria. A lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por sentenca condenatoria transitada em julgado.",
      interpretacaoExemplo:
        "Interpretacao: combina abolitio criminis e retroatividade benigna. Exemplo: lei que reduz pena de determinado crime pode beneficiar condenados em execucao.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art2",
    },
    {
      artigo: "Art. 4o do Codigo Penal",
      leiSeca: "Considera-se praticado o crime no momento da acao ou omissao, ainda que outro seja o momento do resultado.",
      interpretacaoExemplo:
        "Interpretacao: o marco temporal e a conduta, nao o resultado. Exemplo: disparo efetuado hoje com resultado morte dias depois segue lei vigente na data do disparo.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art4",
    },
    {
      artigo: "Art. 5o do Codigo Penal",
      leiSeca:
        "Aplica-se a lei brasileira, sem prejuizo de convencoes, tratados e regras de direito internacional, ao crime cometido no territorio nacional. Para os efeitos penais, consideram-se como extensao do territorio nacional as embarcacoes e aeronaves brasileiras de natureza publica ou a servico do governo brasileiro onde quer que se encontrem, bem como as aeronaves e embarcacoes brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espaco aereo correspondente ou em alto-mar.",
      interpretacaoExemplo:
        "Interpretacao: regra de territorialidade com extensoes legais para meios de transporte brasileiros. Exemplo: furto em navio mercante brasileiro em alto-mar pode ser julgado sob lei penal brasileira.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art5",
    },
  ],
};

const THEME_DIREITO_PENAL_CRIMES_ADMIN_PUBLICA: ThemeContent = {
  id: "dp-crimes-administracao-publica",
  titulo: "Crimes contra a administracao publica",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Sao condutas que atentam contra o funcionamento, a moralidade, o patrimonio e a probidade da Administracao Publica. O Codigo Penal organiza esses crimes em grupos, com destaque para delitos praticados por funcionario publico contra a administracao em geral e delitos praticados por particular contra a administracao.",
  diaADia: [
    "Proteger o interesse coletivo e a confianca no funcionamento dos orgaos publicos.",
    "Reprimir desvios funcionais, exigencias ilicitas e corrupcao em relacoes com o poder publico.",
    "Punir tentativas de compra de ato funcional por particulares e preservar imparcialidade administrativa.",
    "Assegurar que servicos publicos operem com integridade, eficiencia e legalidade.",
  ],
  exemploTexto:
    "Quando um agente publico se aproveita do cargo para desviar bem sob sua guarda, ou quando particular oferece vantagem para alterar ato de oficio, o sistema penal atua para recompor a ordem juridica e proteger a administracao.",
  exemploCompreensao:
    "Compreensao: peculato, concussao e corrupcao passiva envolvem condutas de funcionario publico; corrupcao ativa e praticada pelo particular que oferece ou promete vantagem indevida.",
  exemploInterpretacao:
    "Interpretacao: a diferenca entre exigir (concussao), solicitar/receber (corrupcao passiva) e oferecer/prometer (corrupcao ativa) define enquadramento tipico, pena e estrategia de prova objetiva.",
  textoBaseQuestoes:
    "Nos crimes contra a administracao publica, a banca costuma cobrar verbos nucleares dos tipos penais e contexto da conduta. Peculato (art. 312), concussao (art. 316), corrupcao passiva (art. 317) e corrupcao ativa (art. 333) concentram cobranca recorrente em provas de tribunais.",
  questoes: [
    {
      id: "dpcap-q1",
      enunciado:
        "Joao, funcionario publico, utiliza veiculo oficial da reparticao para fazer mudanca particular de sua residencia. A conduta, em tese, configura:",
      alternativas: [
        { letra: "A", texto: "Concussao." },
        { letra: "B", texto: "Corrupcao passiva." },
        { letra: "C", texto: "Peculato-desvio." },
        { letra: "D", texto: "Prevaricacao." },
        { letra: "E", texto: "Advocacia administrativa." },
      ],
      correta: "C",
      comentario:
        "No peculato-desvio, o funcionario desvia a finalidade do bem sob posse funcional, em proveito proprio ou alheio.",
    },
    {
      id: "dpcap-q2",
      enunciado: "A diferenca central entre concussao (art. 316) e corrupcao passiva (art. 317) esta no verbo nuclear. Na concussao, o agente:",
      alternativas: [
        { letra: "A", texto: "Solicita vantagem indevida." },
        { letra: "B", texto: "Recebe vantagem indevida." },
        { letra: "C", texto: "Aceita promessa de vantagem indevida." },
        { letra: "D", texto: "Exige vantagem indevida." },
        { letra: "E", texto: "Oferece vantagem indevida." },
      ],
      correta: "D",
      comentario:
        "Concussao e crime de exigencia de vantagem indevida em razao da funcao. Corrupcao passiva envolve solicitar, receber ou aceitar promessa.",
    },
    {
      id: "dpcap-q3",
      enunciado:
        "Cidadao oferece R$ 500,00 a servidor do tribunal para agilizar tramitacao processual. Em tese, o particular pratica:",
      alternativas: [
        { letra: "A", texto: "Corrupcao ativa." },
        { letra: "B", texto: "Corrupcao passiva." },
        { letra: "C", texto: "Concussao." },
        { letra: "D", texto: "Prevaricacao." },
        { letra: "E", texto: "Peculato." },
      ],
      correta: "A",
      comentario:
        "No art. 333 do CP, oferecer ou prometer vantagem indevida a funcionario para determinar ato de oficio configura corrupcao ativa.",
    },
    {
      id: "dpcap-q4",
      enunciado:
        "No peculato-furto, o funcionario publico, mesmo sem posse previa do bem, subtrai ou concorre para subtracao valendo-se de:",
      alternativas: [
        { letra: "A", texto: "Ameaca ou violencia direta contra a vitima." },
        { letra: "B", texto: "Facilidade proporcionada pela qualidade de funcionario." },
        { letra: "C", texto: "Erro de tipo invencivel de terceiro." },
        { letra: "D", texto: "Exclusiva autorizacao do superior hierarquico." },
        { letra: "E", texto: "Abuso de direito civil em contrato administrativo." },
      ],
      correta: "B",
      comentario:
        "A qualificacao funcional facilita a subtracao, caracterizando peculato-furto nos termos do art. 312, paragrafo 1o, do CP.",
    },
    {
      id: "dpcap-q5",
      enunciado:
        "Na corrupcao passiva, o crime se consuma mesmo que o funcionario apenas aceite promessa de vantagem futura, sem recebimento imediato em dinheiro. Essa afirmacao esta:",
      alternativas: [
        { letra: "A", texto: "Correta, porque o tipo penal inclui aceitar promessa de vantagem indevida." },
        { letra: "B", texto: "Incorreta, pois exige recebimento material para consumacao." },
        { letra: "C", texto: "Correta apenas se houver violencia ou grave ameaca." },
        { letra: "D", texto: "Incorreta, pois a conduta e atipica sem dano patrimonial comprovado." },
        { letra: "E", texto: "Correta somente quando o valor prometido superar limite legal minimo." },
      ],
      correta: "A",
      comentario:
        "O art. 317 expressamente admite consumacao com solicitacao, recebimento ou aceitacao de promessa de vantagem indevida.",
    },
  ],
  gabaritoComentado: [
    "1) C - Peculato-desvio: desvio da finalidade de bem sob posse funcional.",
    "2) D - Concussao se caracteriza por EXIGIR vantagem indevida.",
    "3) A - Particular que oferece ou promete vantagem pratica corrupcao ativa.",
    "4) B - Peculato-furto depende de facilidade funcional para subtracao.",
    "5) A - Corrupcao passiva consuma-se tambem com aceitacao de promessa.",
  ],
  artigosTema: [
    {
      artigo: "Art. 312 do Codigo Penal",
      leiSeca:
        "Apropriar-se o funcionario publico de dinheiro, valor ou qualquer outro bem movel, publico ou particular, de que tem a posse em razao do cargo, ou desvia-lo, em proveito proprio ou alheio. Paragrafo 1o: aplica-se a mesma pena se o funcionario, embora nao tendo a posse, subtrai ou concorre para que seja subtraido, valendo-se de facilidade proporcionada pela qualidade de funcionario.",
      interpretacaoExemplo:
        "Interpretacao: abrange peculato-apropriacao, peculato-desvio e peculato-furto. Exemplo: uso de veiculo oficial para interesse privado e forma de desvio da finalidade publica do bem.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art312",
    },
    {
      artigo: "Art. 316 do Codigo Penal",
      leiSeca:
        "Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da funcao ou antes de assumi-la, mas em razao dela, vantagem indevida.",
      interpretacaoExemplo:
        "Interpretacao: a exigencia distingue concussao de corrupcao passiva. Exemplo: fiscal condiciona nao aplicacao de autuacao ao pagamento imediato de valor ilicito.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art316",
    },
    {
      artigo: "Art. 317 do Codigo Penal",
      leiSeca:
        "Solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da funcao ou antes de assumi-la, mas em razao dela, vantagem indevida, ou aceitar promessa de tal vantagem.",
      interpretacaoExemplo:
        "Interpretacao: e crime formal e pode consumar-se com simples solicitacao ou aceitacao de promessa. Exemplo: servidor pede quantia para acelerar ato de oficio.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art317",
    },
    {
      artigo: "Art. 333 do Codigo Penal",
      leiSeca:
        "Oferecer ou prometer vantagem indevida a funcionario publico, para determina-lo a praticar, omitir ou retardar ato de oficio.",
      interpretacaoExemplo:
        "Interpretacao: pune o particular corruptor, independentemente de aceite do funcionario para configuracao tipica basica. Exemplo: pagamento ofertado para evitar multa regularmente aplicavel.",
      link: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm#art333",
    },
  ],
};

const THEME_DIREITO_ADMINISTRATIVO_ADM_DIRETA_INDIRETA: ThemeContent = {
  id: "da-adm-publica-direta-indireta",
  titulo: "Administracao publica direta e indireta",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "A Administracao Publica Direta corresponde aos orgaos que integram a estrutura central dos entes politicos (Uniao, Estados, Distrito Federal e Municipios). A Administracao Publica Indireta corresponde a entidades com personalidade juridica propria, criadas para executar atividades especializadas, como autarquias, fundacoes, empresas publicas e sociedades de economia mista.",
  diaADia: [
    "Organizar a execucao de servicos publicos por nivel de responsabilidade e especializacao tecnica.",
    "Permitir que atividades centrais sejam executadas por ministerios e secretarias, enquanto tarefas especificas podem ser descentralizadas para entidades da administracao indireta.",
    "Garantir que tanto a administracao direta quanto a indireta cumpram os principios constitucionais do art. 37 (LIMPE).",
    "Exigir base legal para criacao de entidades da administracao indireta, evitando estruturas sem controle legislativo.",
  ],
  exemploTexto:
    "A Secretaria Estadual de Seguranca atua como orgao da administracao direta. Ja uma autarquia previdenciaria, como o INSS, integra a administracao indireta e executa funcao especializada com personalidade juridica propria.",
  exemploCompreensao:
    "Compreensao: administracao direta e composta por orgaos dos entes federativos; administracao indireta e composta por entidades criadas por lei para finalidades especificas.",
  exemploInterpretacao:
    "Interpretacao: descentralizar por meio da administracao indireta nao afasta o dever de cumprir legalidade, impessoalidade, moralidade, publicidade e eficiencia.",
  textoBaseQuestoes:
    "O art. 37 da Constituicao determina que a administracao publica direta e indireta, em todos os entes federativos e Poderes, deve obedecer aos principios de legalidade, impessoalidade, moralidade, publicidade e eficiencia. O inciso XIX exige lei especifica para criar autarquia e autorizar instituicao de empresa publica, sociedade de economia mista e fundacao.",
  questoes: [
    {
      id: "daadm-q1",
      enunciado:
        "Assinale a alternativa que apresenta apenas entidades da administracao indireta:",
      alternativas: [
        { letra: "A", texto: "Ministerios e Secretarias." },
        { letra: "B", texto: "Autarquias e Fundacoes Publicas." },
        { letra: "C", texto: "Delegacias e postos de saude municipais." },
        { letra: "D", texto: "Presidencia da Republica e Governos Estaduais." },
        { letra: "E", texto: "Camara Municipal e Secretaria da Fazenda." },
      ],
      correta: "B",
      comentario:
        "Autarquias e fundacoes publicas integram a administracao indireta. Ministerios e secretarias pertencem a administracao direta.",
    },
    {
      id: "daadm-q2",
      enunciado:
        "De acordo com o art. 37, XIX, da Constituicao Federal, a criacao de autarquia ocorre por meio de:",
      alternativas: [
        { letra: "A", texto: "Decreto do chefe do Executivo." },
        { letra: "B", texto: "Contrato administrativo com licitacao previa." },
        { letra: "C", texto: "Lei especifica." },
        { letra: "D", texto: "Decisao judicial com efeito constitutivo geral." },
        { letra: "E", texto: "Portaria ministerial publicada no Diario Oficial." },
      ],
      correta: "C",
      comentario:
        "A Constituicao exige lei especifica para criacao de autarquia e autorizacao legal para instituicao das demais entidades da indireta.",
    },
    {
      id: "daadm-q3",
      enunciado:
        "O principio constitucional que exige transparencia dos atos administrativos para controle social e o da:",
      alternativas: [
        { letra: "A", texto: "Eficiencia." },
        { letra: "B", texto: "Publicidade." },
        { letra: "C", texto: "Impessoalidade." },
        { letra: "D", texto: "Legalidade." },
        { letra: "E", texto: "Proporcionalidade administrativa." },
      ],
      correta: "B",
      comentario:
        "Publicidade impõe divulgacao dos atos administrativos, salvo hipoteses legais de sigilo.",
    },
    {
      id: "daadm-q4",
      enunciado: "Sociedades de economia mista, como Banco do Brasil e Petrobras, pertencem a:",
      alternativas: [
        { letra: "A", texto: "Administracao Direta." },
        { letra: "B", texto: "Administracao Indireta." },
        { letra: "C", texto: "Iniciativa privada pura, sem controle estatal." },
        { letra: "D", texto: "Organizacoes sociais privadas sem fins publicos." },
        { letra: "E", texto: "Poder Judiciario federal." },
      ],
      correta: "B",
      comentario:
        "Sociedade de economia mista e entidade da administracao indireta, com participacao estatal e regencia especifica.",
    },
    {
      id: "daadm-q5",
      enunciado:
        "Qual principio veda uso de obra publica para promocao pessoal de autoridade, com nome ou foto em placas oficiais?",
      alternativas: [
        { letra: "A", texto: "Eficiencia." },
        { letra: "B", texto: "Impessoalidade." },
        { letra: "C", texto: "Dualidade administrativa." },
        { letra: "D", texto: "Autonomia federativa." },
        { letra: "E", texto: "Hierarquia procedimental." },
      ],
      correta: "B",
      comentario:
        "Impessoalidade impede personalizacao de atos e publicidade institucional para enaltecimento de agente publico.",
    },
  ],
  gabaritoComentado: [
    "1) B - Autarquias e fundacoes publicas sao entidades tipicas da administracao indireta.",
    "2) C - Art. 37, XIX: autarquia e criada por lei especifica.",
    "3) B - Publicidade garante transparencia e controle social.",
    "4) B - Sociedade de economia mista integra a administracao indireta.",
    "5) B - Impessoalidade veda promocao pessoal em atos e obras publicas.",
  ],
  artigosTema: [
    {
      artigo: "Art. 37, caput, da Constituicao Federal",
      leiSeca:
        "A administracao publica direta e indireta de qualquer dos Poderes da Uniao, dos Estados, do Distrito Federal e dos Municipios obedecera aos principios de legalidade, impessoalidade, moralidade, publicidade e eficiencia.",
      interpretacaoExemplo:
        "Interpretacao: os principios LIMPE vinculam toda atuacao administrativa. Exemplo: publicidade oficial com nome e foto de gestor viola impessoalidade e moralidade.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art37",
    },
    {
      artigo: "Art. 37, inciso XIX, da Constituicao Federal",
      leiSeca:
        "Somente por lei especifica podera ser criada autarquia e autorizada a instituicao de empresa publica, de sociedade de economia mista e de fundacao, cabendo a lei complementar, neste ultimo caso, definir as areas de sua atuacao.",
      interpretacaoExemplo:
        "Interpretacao: a formacao de entidades da administracao indireta depende de comando legislativo previo. Exemplo: o Executivo nao cria autarquia por decreto; necessita lei especifica.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art37xix",
    },
  ],
};

const THEME_DIREITO_ADMINISTRATIVO_ATOS_ADMINISTRATIVOS: ThemeContent = {
  id: "da-atos-administrativos",
  titulo: "Atos administrativos: requisitos, atributos, classificacao e invalidacao",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Atos administrativos sao declaracoes unilaterais da Administracao Publica (ou de quem a represente) que produzem efeitos juridicos imediatos, com a finalidade de atender ao interesse publico. Por meio deles, o Estado cria, reconhece, modifica, extingue ou restringe direitos e obrigacoes no mundo juridico.",
  diaADia: [
    "Permitir que a Administracao atue de forma concreta e organizada: conceder licencas, aplicar multas, nomear servidores e autorizar atividades.",
    "Garantir controle de legalidade sobre cada decisao estatal, exigindo observancia de requisitos formais e materiais.",
    "Diferenciar quando um ato deve ser mantido, anulado ou revogado, evitando inseguranca juridica.",
    "Assegurar equilibrio entre autoridade publica e direitos do administrado, com base em legalidade, proporcionalidade e motivacao.",
  ],
  exemploTexto:
    "Um agente de transito autua veiculo estacionado em local proibido. A multa e ato administrativo que decorre de competencia legal, possui motivo (infracao constatada) e produz objeto juridico (imposicao de penalidade).",
  exemploCompreensao:
    "Compreensao: o ato administrativo existe para produzir efeitos juridicos imediatos dentro da esfera publica.",
  exemploInterpretacao:
    "Interpretacao: se faltar elemento essencial (como competencia ou finalidade publica), o ato pode ser invalidado por ilegalidade.",
  textoBaseQuestoes:
    "Na teoria classica, os requisitos do ato administrativo sao competencia, finalidade, forma, motivo e objeto (FFMOO/FFMOC). Seus atributos incluem presuncao de legitimidade, imperatividade, autoexecutoriedade e tipicidade. Se o ato e ilegal, cabe anulacao com efeitos ex tunc; se e legal, mas inconveniente, cabe revogacao com efeitos ex nunc.",
  questoes: [
    {
      id: "daatos-q1",
      enunciado:
        "No que se refere aos atributos dos atos administrativos, a caracteristica que permite a execucao direta da decisao administrativa, sem autorizacao judicial previa, e a:",
      alternativas: [
        { letra: "A", texto: "Tipicidade." },
        { letra: "B", texto: "Imperatividade." },
        { letra: "C", texto: "Autoexecutoriedade." },
        { letra: "D", texto: "Presuncao de legitimidade." },
        { letra: "E", texto: "Motivacao." },
      ],
      correta: "C",
      comentario:
        "Autoexecutoriedade e a possibilidade de a Administracao executar materialmente o ato em hipoteses legais, sem ordem judicial previa.",
    },
    {
      id: "daatos-q2",
      enunciado:
        "Quando a Administracao extingue ato valido por razoes de conveniencia e oportunidade, ocorre:",
      alternativas: [
        { letra: "A", texto: "Anulacao." },
        { letra: "B", texto: "Revogacao." },
        { letra: "C", texto: "Cassacao." },
        { letra: "D", texto: "Convalidacao." },
        { letra: "E", texto: "Prescricao administrativa." },
      ],
      correta: "B",
      comentario:
        "Revogacao incide sobre ato legal, mas inconveniente ou inoportuno, com efeitos prospectivos (ex nunc).",
    },
    {
      id: "daatos-q3",
      enunciado:
        "Nos elementos do ato administrativo, o requisito que corresponde ao resultado juridico imediato produzido pelo ato e o:",
      alternativas: [
        { letra: "A", texto: "Competencia." },
        { letra: "B", texto: "Forma." },
        { letra: "C", texto: "Motivo." },
        { letra: "D", texto: "Objeto." },
        { letra: "E", texto: "Finalidade." },
      ],
      correta: "D",
      comentario:
        "Objeto e o efeito juridico concreto do ato: autorizar, proibir, punir, nomear, entre outros.",
    },
    {
      id: "daatos-q4",
      enunciado:
        "Ato administrativo com vicio insanavel de legalidade deve ser retirado do ordenamento por meio de:",
      alternativas: [
        { letra: "A", texto: "Revogacao, com efeitos ex nunc." },
        { letra: "B", texto: "Anulacao, com efeitos ex tunc." },
        { letra: "C", texto: "Convalidacao, com efeitos ex nunc." },
        { letra: "D", texto: "Ratificacao por autoridade superior." },
        { letra: "E", texto: "Suspensao ate homologacao judicial." },
      ],
      correta: "B",
      comentario:
        "Vicio de legalidade impone anulacao (autotutela), retroagindo para desconstituir o ato desde a origem.",
    },
    {
      id: "daatos-q5",
      enunciado:
        "No estudo dos requisitos do ato administrativo, o elemento que explica o por que do ato (pressupostos de fato e de direito) e o:",
      alternativas: [
        { letra: "A", texto: "Sujeito competente." },
        { letra: "B", texto: "Finalidade publica." },
        { letra: "C", texto: "Motivo." },
        { letra: "D", texto: "Forma." },
        { letra: "E", texto: "Tipicidade." },
      ],
      correta: "C",
      comentario:
        "Motivo sao as circunstancias de fato e de direito que justificam a pratica do ato administrativo.",
    },
  ],
  gabaritoComentado: [
    "1) C - Autoexecutoriedade permite execucao direta em hipoteses legais.",
    "2) B - Revogacao retira ato valido por conveniencia e oportunidade.",
    "3) D - Objeto e o efeito juridico concreto produzido pelo ato.",
    "4) B - Ilegalidade gera anulacao com efeitos retroativos (ex tunc).",
    "5) C - Motivo corresponde aos pressupostos de fato e de direito.",
  ],
  artigosTema: [
    {
      artigo: "Art. 2o da Lei 9.784/1999",
      leiSeca:
        "A Administracao Publica obedecera, dentre outros, aos principios da legalidade, finalidade, motivacao, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditorio, seguranca juridica, interesse publico e eficiencia.",
      interpretacaoExemplo:
        "Interpretacao: a pratica de atos administrativos exige observancia de parametros de legalidade e proporcionalidade. Exemplo: sancao desproporcional para infracao leve viola o art. 2o e pode ser anulada.",
      link: "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm#art2",
    },
    {
      artigo: "Art. 53 da Lei 9.784/1999",
      leiSeca:
        "A Administracao deve anular seus proprios atos, quando eivados de vicio de legalidade, e pode revoga-los por motivo de conveniencia ou oportunidade, respeitados os direitos adquiridos.",
      interpretacaoExemplo:
        "Interpretacao: consagra a autotutela administrativa (anulacao por ilegalidade e revogacao por merito administrativo). Exemplo: alvara concedido sem requisitos legais pode ser anulado pela propria Administracao.",
      link: "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm#art53",
    },
    {
      artigo: "Sumula 473 do STF",
      leiSeca:
        "A administracao pode anular seus proprios atos, quando eivados de vicios que os tornam ilegais, porque deles nao se originam direitos; ou revoga-los, por motivo de conveniencia ou oportunidade, respeitados os direitos adquiridos, e ressalvada, em todos os casos, a apreciacao judicial.",
      interpretacaoExemplo:
        "Interpretacao: reforca o poder-dever de autotutela e confirma controle judicial posterior. Exemplo: administrado pode contestar judicialmente anulacao ou revogacao que afete sua esfera juridica.",
      link: "https://jurisprudencia.stf.jus.br/pages/search/seq-sumula473/false",
    },
  ],
};

const THEME_DIREITO_ADMINISTRATIVO_PODERES_ADMINISTRACAO: ThemeContent = {
  id: "da-poderes-administracao",
  titulo: "Poderes da Administracao",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Os poderes da Administracao representam instrumentos juridicos para o Estado agir em favor do interesse publico, com limites legais e controle judicial. O estudo envolve poder vinculado, discricionario, hierarquico, disciplinar, regulamentar e poder de policia, cada um com finalidade propria e regime especifico.",
  diaADia: [
    "Definir quando o agente publico deve agir de forma obrigatoria (vinculada) ou com margem de conveniencia e oportunidade (discricionaria).",
    "Organizar a estrutura interna por hierarquia, permitindo delegacao, avocacao, fiscalizacao e distribuicao funcional.",
    "Punir faltas funcionais e preservar etica no servico publico por meio do poder disciplinar.",
    "Detalhar a execucao de leis por decretos regulamentares e exercer poder de policia para proteger seguranca, higiene, ordem e interesse coletivo.",
  ],
  exemploTexto:
    "A Vigilancia Sanitaria interdita restaurante com risco a saude publica. A medida limita atividade privada em nome da coletividade (poder de policia), e deve respeitar legalidade, proporcionalidade e controle posterior.",
  exemploCompreensao:
    "Compreensao: cada poder administrativo cumpre funcao propria - vinculado (sem escolha), discricionario (escolha limitada), hierarquico (organizacao interna), disciplinar (sancao funcional), regulamentar (detalhamento da lei) e policia (limitacao de direitos para interesse publico).",
  exemploInterpretacao:
    "Interpretacao: nenhum poder e absoluto. Mesmo em atos discricionarios e de policia, ha limites constitucionais e legais, com possibilidade de controle judicial em caso de abuso, desvio de finalidade ou desproporcionalidade.",
  textoBaseQuestoes:
    "No Direito Administrativo, a banca costuma diferenciar verbos e finalidades de cada poder. Poder vinculado impõe conduta obrigatoria; poder discricionario envolve merito administrativo; poder hierarquico permite delegar e avocar; poder disciplinar sanciona faltas funcionais; poder regulamentar detalha a execucao da lei; poder de policia restringe direitos individuais em favor do interesse coletivo.",
  questoes: [
    {
      id: "dapod-q1",
      enunciado: "No que se refere ao poder de policia administrativa, assinale a alternativa correta:",
      alternativas: [
        { letra: "A", texto: "Pode ser delegado integralmente a particular para exercicio coativo com finalidade lucrativa." },
        { letra: "B", texto: "Manifestacao ocorre apenas de forma repressiva, nunca preventiva." },
        { letra: "C", texto: "Permite restringir direitos individuais em beneficio da coletividade e do interesse publico." },
        { letra: "D", texto: "E poder ilimitado e imune a controle judicial." },
        { letra: "E", texto: "Somente existe no ambito do processo penal." },
      ],
      correta: "C",
      comentario:
        "O poder de policia limita direitos individuais para proteger interesses coletivos (seguranca, higiene, ordem), com limites legais e controle jurisdicional.",
    },
    {
      id: "dapod-q2",
      enunciado: "Quando o superior hierarquico chama para si atribuicao que estava com subordinado, ocorre:",
      alternativas: [
        { letra: "A", texto: "Delegacao." },
        { letra: "B", texto: "Avocacao." },
        { letra: "C", texto: "Convalidacao." },
        { letra: "D", texto: "Cassacao." },
        { letra: "E", texto: "Caducidade." },
      ],
      correta: "B",
      comentario: "Avocacao e o retorno da competencia ao superior, dentro dos limites legais e sem prejuizo indevido ao administrado.",
    },
    {
      id: "dapod-q3",
      enunciado: "A aplicacao de sancao a servidor por falta funcional e manifestacao do poder:",
      alternativas: [
        { letra: "A", texto: "Regulamentar." },
        { letra: "B", texto: "Hierarquico." },
        { letra: "C", texto: "Disciplinar." },
        { letra: "D", texto: "Discricionario." },
        { letra: "E", texto: "Vinculado exclusivamente judicial." },
      ],
      correta: "C",
      comentario: "Poder disciplinar autoriza apuracao e sancao de infracoes funcionais de servidores e de vinculados com sujeicao especial.",
    },
    {
      id: "dapod-q4",
      enunciado: "Sobre o poder discricionario, assinale a alternativa correta:",
      alternativas: [
        { letra: "A", texto: "Confere liberdade absoluta, inclusive para agir contra a lei." },
        { letra: "B", texto: "Permite escolha tecnica dentro de conveniencia e oportunidade, nos limites legais." },
        { letra: "C", texto: "Corresponde a atuacao integralmente vinculada sem margem de escolha." },
        { letra: "D", texto: "E sempre imune ao controle judicial." },
        { letra: "E", texto: "Substitui necessidade de motivacao do ato administrativo." },
      ],
      correta: "B",
      comentario: "Discricionariedade existe apenas no espaco autorizado pela lei e deve respeitar finalidade publica, proporcionalidade e motivacao.",
    },
    {
      id: "dapod-q5",
      enunciado:
        "A edicao de decreto por Governador para detalhar a execucao de lei estadual e manifestacao de qual poder administrativo?",
      alternativas: [
        { letra: "A", texto: "Vinculado." },
        { letra: "B", texto: "Disciplinar." },
        { letra: "C", texto: "De policia." },
        { letra: "D", texto: "Regulamentar." },
        { letra: "E", texto: "Hierarquico." },
      ],
      correta: "D",
      comentario: "O poder regulamentar detalha a fiel execucao da lei por meio de decretos normativos do chefe do Executivo.",
    },
  ],
  gabaritoComentado: [
    "1) C - Poder de policia limita direitos para proteger o interesse coletivo.",
    "2) B - Avocacao: superior chama a competencia para si.",
    "3) C - Sancao por falta funcional decorre do poder disciplinar.",
    "4) B - Discricionariedade e escolha juridicamente limitada.",
    "5) D - Decreto de execucao de lei e expressao do poder regulamentar.",
  ],
  artigosTema: [
    {
      artigo: "Art. 78 do Codigo Tributario Nacional",
      leiSeca:
        "Considera-se poder de policia atividade da administracao publica que, limitando ou disciplinando direito, interesse ou liberdade, regula a pratica de ato ou abstencao de fato, em razao de interesse publico concernente a seguranca, a higiene, a ordem, aos costumes, a disciplina da producao e do mercado, ao exercicio de atividades economicas dependentes de concessao ou autorizacao do Poder Publico, a tranquilidade publica ou ao respeito a propriedade e aos direitos individuais ou coletivos.",
      interpretacaoExemplo:
        "Interpretacao: autoriza restricoes estatais proporcionais para tutela do interesse publico. Exemplo: multa de transito por excesso de velocidade para proteger seguranca viaria.",
      link: "https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm#art78",
    },
    {
      artigo: "Art. 11 da Lei 9.784/1999",
      leiSeca:
        "A competencia e irrenunciavel e se exerce pelos orgaos administrativos a que foi atribuida como propria, salvo os casos de delegacao e avocacao legalmente admitidos.",
      interpretacaoExemplo:
        "Interpretacao: a regra e o exercicio da competencia pelo titular originario, com excecoes legais para organizar a administracao. Exemplo: gestor nao pode abdicar definitivamente de sua competencia, mas pode delegar atos especificos dentro da lei.",
      link: "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm#art11",
    },
    {
      artigo: "Art. 12 da Lei 9.784/1999",
      leiSeca:
        "Um orgao administrativo e seu titular poderao, se nao houver impedimento legal, delegar parte da sua competencia a outros orgaos ou titulares, ainda que estes nao lhe sejam hierarquicamente subordinados, quando for conveniente, em razao de circunstancias de indole tecnica, social, economica, juridica ou territorial.",
      interpretacaoExemplo:
        "Interpretacao: a delegacao e instrumento de eficiencia administrativa e racionalizacao do trabalho, sem transferencia definitiva da titularidade da competencia. Exemplo: diretor delega assinatura de atos de menor complexidade a gerente tecnico.",
      link: "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm#art12",
    },
  ],
};

const THEME_DIREITO_ADMINISTRATIVO_AGENTES_PUBLICOS: ThemeContent = {
  id: "da-agentes-publicos",
  titulo: "Agentes publicos",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Agente publico e toda pessoa que exerce funcao estatal, de forma permanente ou temporaria, remunerada ou gratuita. O conceito e amplo e inclui agentes politicos, administrativos, honorificos e delegados. A classificacao permite compreender como o Estado organiza atribuicoes, responsabilidades e regimes juridicos na prestacao de servicos publicos.",
  diaADia: [
    "Definir direitos, deveres, forma de ingresso e regime juridico de quem atua em nome do Estado.",
    "Distinguir cargo, emprego e funcao publica para evitar confusao em concursos e em aplicacao pratica.",
    "Assegurar que ingresso em cargo ou emprego publico observe concurso, salvo excecoes constitucionais.",
    "Organizar a estrutura administrativa com distribuicao clara de responsabilidade funcional e controle.",
  ],
  exemploTexto:
    "Um mesario eleitoral atua como agente honorifico. Um auditor fiscal e servidor estatutario (cargo). Um escriturario de empresa estatal atua sob regime celetista (emprego).",
  exemploCompreensao:
    "Compreensao: agentes publicos incluem desde agentes politicos (presidente, governador, prefeito) ate servidores, empregados publicos, temporarios, honorificos e delegados.",
  exemploInterpretacao:
    "Interpretacao: a banca costuma confundir as especies e o regime juridico. O ponto-chave e separar forma de vinculo com o Estado (cargo, emprego ou funcao) e regra de ingresso (concurso, em regra, para cargo e emprego).",
  textoBaseQuestoes:
    "O estudo de agentes publicos exige leitura dos arts. 37 a 41 da Constituicao, com foco em concurso publico, cargos em comissao, regime juridico, estabilidade e contratacao temporaria por excepcional interesse publico.",
  questoes: [
    {
      id: "daag-q1",
      enunciado: "De acordo com a Constituicao Federal, a investidura em cargo ou emprego publico depende de:",
      alternativas: [
        { letra: "A", texto: "Apenas indicacao politica para cargos de nivel medio." },
        { letra: "B", texto: "Aprovacao previa em concurso publico de provas ou de provas e titulos." },
        { letra: "C", texto: "Processo seletivo simplificado para qualquer cargo permanente." },
        { letra: "D", texto: "Nomeacao direta pelo Governador, independentemente da funcao." },
        { letra: "E", texto: "Escolha discricionaria da autoridade sem previsao legal." },
      ],
      correta: "B",
      comentario: "Regra constitucional do art. 37, II: concurso publico para cargo e emprego, ressalvadas as hipoteses de cargo em comissao.",
    },
    {
      id: "daag-q2",
      enunciado:
        "Os agentes que exercem funcoes publicas de forma transitoria e, em regra, sem remuneracao, como mesarios eleitorais, classificam-se como:",
      alternativas: [
        { letra: "A", texto: "Agentes politicos." },
        { letra: "B", texto: "Agentes delegados." },
        { letra: "C", texto: "Agentes honorificos." },
        { letra: "D", texto: "Empregados publicos." },
        { letra: "E", texto: "Servidores estatutarios." },
      ],
      correta: "C",
      comentario: "Agentes honorificos exercem munus publico eventual, geralmente sem vinculo remuneratorio permanente.",
    },
    {
      id: "daag-q3",
      enunciado: "Sobre cargos em comissao, assinale a alternativa correta:",
      alternativas: [
        { letra: "A", texto: "Exigem concurso publico de provas e titulos." },
        { letra: "B", texto: "Destinam-se apenas as atribuicoes de direcao, chefia e assessoramento." },
        { letra: "C", texto: "Garantem estabilidade apos dois anos de exercicio." },
        { letra: "D", texto: "Podem ser criados por ato infralegal sem previsao em lei." },
        { letra: "E", texto: "Sao privativos, sem excecao, de servidores efetivos." },
      ],
      correta: "B",
      comentario: "A Constituicao reserva os cargos em comissao para direcao, chefia e assessoramento, de livre nomeacao e exoneracao.",
    },
    {
      id: "daag-q4",
      enunciado: "O regime juridico predominante dos empregados de empresas publicas e sociedades de economia mista e:",
      alternativas: [
        { letra: "A", texto: "Estatutario." },
        { letra: "B", texto: "Honorifico." },
        { letra: "C", texto: "Celetista (CLT)." },
        { letra: "D", texto: "Temporario de excecao." },
        { letra: "E", texto: "Vitaliciedade administrativa." },
      ],
      correta: "C",
      comentario: "Empregados publicos, em regra, submetem-se a CLT, embora vinculados a entidades da administracao indireta.",
    },
    {
      id: "daag-q5",
      enunciado:
        "A funcao publica exercida por tempo determinado para atender necessidade temporaria de excepcional interesse publico refere-se a:",
      alternativas: [
        { letra: "A", texto: "Servidores vitalicios." },
        { letra: "B", texto: "Contratados temporarios." },
        { letra: "C", texto: "Agentes politicos eletivos." },
        { letra: "D", texto: "Estagiarios sem vinculo funcional." },
        { letra: "E", texto: "Terceirizados com delegacao de poder de policia." },
      ],
      correta: "B",
      comentario: "A contratacao temporaria decorre de necessidade excepcional e prazo certo, conforme previsao constitucional e legal.",
    },
  ],
  gabaritoComentado: [
    "1) B - Concurso publico e a regra para investidura em cargo ou emprego publico.",
    "2) C - Mesarios e jurados sao exemplos classicos de agentes honorificos.",
    "3) B - Cargos em comissao destinam-se a direcao, chefia e assessoramento.",
    "4) C - Empresas publicas e sociedades de economia mista adotam regime celetista para empregados.",
    "5) B - Necessidade temporaria de excepcional interesse publico legitima contratacao temporaria.",
  ],
  artigosTema: [
    {
      artigo: "Art. 37, caput e inciso II, da Constituicao Federal",
      leiSeca:
        "A administracao publica direta e indireta obedecera aos principios de legalidade, impessoalidade, moralidade, publicidade e eficiencia. A investidura em cargo ou emprego publico depende de aprovacao previa em concurso publico de provas ou de provas e titulos, ressalvadas as nomeacoes para cargo em comissao declarado em lei de livre nomeacao e exoneração.",
      interpretacaoExemplo:
        "Interpretacao: o ingresso regular no servico publico exige concurso para garantir isonomia e meritocracia, com excecao constitucional para cargos em comissao. Exemplo: nomeacao efetiva de analista sem concurso e inconstitucional.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art37",
    },
    {
      artigo: "Art. 39 da Constituicao Federal",
      leiSeca:
        "A Uniao, os Estados, o Distrito Federal e os Municipios instituirao, no ambito de sua competencia, regime juridico e planos de carreira para os servidores da administracao publica direta, das autarquias e das fundacoes publicas.",
      interpretacaoExemplo:
        "Interpretacao: o dispositivo organiza a profissionalizacao e a estrutura de carreira do funcionalismo, definindo bases para remuneracao, desenvolvimento e gestao de pessoal. Exemplo: plano de carreira de servidores de autarquia estadual.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art39",
    },
    {
      artigo: "Art. 41 da Constituicao Federal",
      leiSeca:
        "Sao estaveis apos tres anos de efetivo exercicio os servidores nomeados para cargo de provimento efetivo em virtude de concurso publico.",
      interpretacaoExemplo:
        "Interpretacao: estabilidade e garantia institucional para proteger o interesse publico e a independencia funcional do servidor efetivo, apos estagio probatorio. Exemplo: servidor nao pode ser exonerado por motivacao politica sem processo legal.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art41",
    },
  ],
};

const THEME_DIREITO_ADMINISTRATIVO_SERVIDORES_PUBLICOS: ThemeContent = {
  id: "da-servidores-publicos",
  titulo: "Servidores publicos",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "O tema servidores publicos envolve ingresso, movimentacao, direitos, deveres, responsabilidades e sancoes no exercicio da funcao estatal. Em linguagem objetiva, provimento e a entrada no cargo; vacancia e a saida; e o regime funcional define o equilibrio entre garantias do servidor e obrigacoes perante a Administracao e a sociedade.",
  diaADia: [
    "Compreender como a Administracao ocupa e desocupa cargos para manter continuidade do servico publico.",
    "Distinguir direitos (remuneracao, ferias, garantias) e deveres (zelo, assiduidade, urbanidade, sigilo e legalidade).",
    "Aplicar corretamente o sistema de responsabilidades civil, penal e administrativa em caso de irregularidades.",
    "Identificar hipoteses de penalidade grave, especialmente demissao por abandono de cargo, improbidade e crime contra a Administracao.",
  ],
  exemploTexto:
    "Servidor aprovado em concurso toma posse e entra em exercicio (provimento originario por nomeacao). Anos depois, ao pedir exoneração para atuar na iniciativa privada, ocorre vacancia. Em situacao diversa, servidor que comete improbidade pode ser demitido e responder tambem nas esferas civil e penal.",
  exemploCompreensao:
    "Compreensao: provimento preenche cargo; vacancia abre vaga. Direitos e deveres estruturam a conduta funcional, e penalidades reprimem faltas graves.",
  exemploInterpretacao:
    "Interpretacao: a banca costuma cruzar conceitos (ex.: confundir reversao com reintegracao, ou vacancia com provimento). Ler os verbos da lei seca e essencial para acertar.",
  textoBaseQuestoes:
    "Na disciplina de servidores publicos, provas cobram formas de provimento (art. 8o da Lei 8.112/1990), deveres funcionais (art. 116) e hipoteses de demissao (art. 132), alem de regras de vacancia e responsabilizacao nas tres esferas.",
  questoes: [
    {
      id: "daser-q1",
      enunciado:
        "De acordo com a Lei 8.112/1990, o retorno a atividade de servidor aposentado por invalidez, quando junta medica oficial declara insubsistentes os motivos da aposentadoria, denomina-se:",
      alternativas: [
        { letra: "A", texto: "Reconducao." },
        { letra: "B", texto: "Reintegracao." },
        { letra: "C", texto: "Reversao." },
        { letra: "D", texto: "Readaptacao." },
        { letra: "E", texto: "Promocao." },
      ],
      correta: "C",
      comentario: "Reversao e o retorno do aposentado, inclusive quando cessam os motivos da aposentadoria por invalidez.",
    },
    {
      id: "daser-q2",
      enunciado: "Assinale a alternativa que apresenta forma de vacancia de cargo publico:",
      alternativas: [
        { letra: "A", texto: "Nomeacao." },
        { letra: "B", texto: "Posse." },
        { letra: "C", texto: "Exercicio." },
        { letra: "D", texto: "Exoneracao." },
        { letra: "E", texto: "Aproveitamento." },
      ],
      correta: "D",
      comentario: "Exoneracao e forma classica de vacancia. Nomeacao, posse e exercicio sao atos de ingresso.",
    },
    {
      id: "daser-q3",
      enunciado:
        "O servidor que, injustificadamente, faltar ao servico por mais de 30 dias consecutivos estara sujeito a penalidade de:",
      alternativas: [
        { letra: "A", texto: "Advertencia escrita." },
        { letra: "B", texto: "Suspensao de ate 90 dias." },
        { letra: "C", texto: "Demissao por abandono de cargo." },
        { letra: "D", texto: "Cassacao de aposentadoria." },
        { letra: "E", texto: "Multa administrativa autonoma." },
      ],
      correta: "C",
      comentario: "Abandono de cargo, nos termos legais, enseja demissao.",
    },
    {
      id: "daser-q4",
      enunciado: "Sobre as responsabilidades do servidor, assinale a alternativa correta:",
      alternativas: [
        { letra: "A", texto: "As sancoes civil, penal e administrativa nao podem ser acumuladas." },
        { letra: "B", texto: "O servidor responde civilmente apenas quando houver dolo." },
        {
          letra: "C",
          texto: "A responsabilidade administrativa e afastada por absolucao criminal que negue existencia do fato ou autoria.",
        },
        { letra: "D", texto: "O servidor nao responde por danos causados a terceiros no exercicio funcional." },
        { letra: "E", texto: "Somente a chefia imediata responde por falhas da equipe." },
      ],
      correta: "C",
      comentario: "A independencia relativa das esferas admite repercussao da absolucao criminal quando inexistente o fato ou negada a autoria.",
    },
    {
      id: "daser-q5",
      enunciado: "Constitui dever funcional expresso do servidor publico:",
      alternativas: [
        { letra: "A", texto: "Ausentar-se do servico durante o expediente sem autorizacao." },
        { letra: "B", texto: "Proceder com urbanidade no trato com as pessoas." },
        { letra: "C", texto: "Recusar fe a documento publico sem justificativa legal." },
        { letra: "D", texto: "Promover manifestacao de desapreco no recinto da reparticao." },
        { letra: "E", texto: "Exercer atividade incompativel com o horario de trabalho." },
      ],
      correta: "B",
      comentario: "Urbanidade, zelo, assiduidade e observancia das normas legais integram o nucleo de deveres do servidor.",
    },
  ],
  gabaritoComentado: [
    "1) C - Reversao: retorno de aposentado a atividade, inclusive por cessacao dos motivos da invalidez.",
    "2) D - Exoneracao e forma de vacancia do cargo publico.",
    "3) C - Falta injustificada por mais de 30 dias consecutivos configura abandono de cargo e pode gerar demissao.",
    "4) C - A absolucao criminal por inexistencia do fato ou negativa de autoria afasta a responsabilidade administrativa correlata.",
    "5) B - Proceder com urbanidade e dever legal expresso.",
  ],
  artigosTema: [
    {
      artigo: "Art. 8o da Lei 8.112/1990",
      leiSeca:
        "Sao formas de provimento de cargo publico: nomeacao, promocao, readaptacao, reversao, aproveitamento, reintegracao e reconducao.",
      interpretacaoExemplo:
        "Interpretacao: o ingresso e a movimentacao funcional seguem formas legais taxativas. Exemplo: servidor aposentado por invalidez que recupera capacidade pode retornar por reversao.",
      link: "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm#art8",
    },
    {
      artigo: "Art. 116 da Lei 8.112/1990",
      leiSeca:
        "Sao deveres do servidor, entre outros: exercer com zelo e dedicacao as atribuicoes do cargo, observar normas legais e regulamentares e guardar sigilo sobre assunto da reparticao.",
      interpretacaoExemplo:
        "Interpretacao: o dispositivo funciona como codigo de conduta funcional. Exemplo: divulgar informacao sigilosa de processo administrativo viola dever legal e pode gerar sancao.",
      link: "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm#art116",
    },
    {
      artigo: "Art. 132 da Lei 8.112/1990",
      leiSeca:
        "A demissao sera aplicada nos casos de crime contra a administracao publica, abandono de cargo, improbidade administrativa e outras faltas graves previstas em lei.",
      interpretacaoExemplo:
        "Interpretacao: demissao e penalidade maxima para condutas gravemente lesivas a legalidade e probidade administrativa. Exemplo: servidor que aceita vantagem indevida para praticar ato de oficio.",
      link: "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm#art132",
    },
  ],
};

const THEME_DIREITO_ADMINISTRATIVO_RESPONSABILIDADE_CIVIL_ESTADO: ThemeContent = {
  id: "da-responsabilidade-civil-estado",
  titulo: "Responsabilidade civil do Estado",
  secao2Titulo: "2) Para que serve?",
  oQueE:
    "Responsabilidade civil do Estado e o dever de indenizar danos causados a terceiros por agentes publicos, nessa qualidade. No modelo constitucional brasileiro, a regra e objetiva: para indenizacao, exige-se comprovacao da acao administrativa, do dano e do nexo causal, sem necessidade de provar dolo ou culpa do agente para responsabilizar o Estado perante a vitima.",
  diaADia: [
    "Proteger o cidadao contra prejuizos decorrentes da atuacao estatal, inclusive em servicos publicos prestados por particulares delegatarios.",
    "Impor padrao de cuidado administrativo, incentivando prevencao de danos e melhor governanca.",
    "Distribuir socialmente o custo da reparacao quando o dano decorre de atividade estatal, evitando que a vitima suporte sozinha o prejuizo.",
    "Permitir acao regressiva do Estado contra o agente responsavel quando houver dolo ou culpa.",
  ],
  exemploTexto:
    "Durante perseguicao, viatura oficial invade muro de residencia. Ainda que o policial estivesse em servico regular, havendo dano e nexo causal com a atividade estatal, o Estado deve indenizar o proprietario.",
  exemploCompreensao:
    "Compreensao: para condenar o Estado, a vitima prova dano e nexo com atuacao do agente publico; nao precisa demonstrar dolo ou culpa do agente na acao principal de indenizacao.",
  exemploInterpretacao:
    "Interpretacao: a responsabilidade objetiva protege a vitima e acelera reparacao, sem impedir o controle interno posterior por meio de acao regressiva contra o agente faltoso.",
  textoBaseQuestoes:
    "Nos termos do art. 37, paragrafo 6o, da Constituicao, pessoas juridicas de direito publico e de direito privado prestadoras de servicos publicos respondem pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso nos casos de dolo ou culpa.",
  questoes: [
    {
      id: "darc-q1",
      enunciado:
        "Nos termos da Constituicao Federal, a responsabilidade civil do Estado por danos causados por seus agentes, nessa qualidade, e, em regra:",
      alternativas: [
        { letra: "A", texto: "Subjetiva, sempre dependente de dolo." },
        { letra: "B", texto: "Objetiva, fundada na teoria do risco administrativo." },
        { letra: "C", texto: "Inexistente, em razao da soberania estatal." },
        { letra: "D", texto: "Restrita a danos materiais, sem abranger danos morais." },
        { letra: "E", texto: "Aplicavel apenas a pessoas juridicas de direito publico, excluindo concessionarias." },
      ],
      correta: "B",
      comentario:
        "A regra constitucional adota responsabilidade objetiva do Estado e das prestadoras de servico publico por danos causados por seus agentes.",
    },
    {
      id: "darc-q2",
      enunciado:
        "Motorista de autarquia municipal, em servico, causa colisao por falha mecanica subita na ambulancia. Nessa hipotese, a responsabilidade do ente publico e, em regra:",
      alternativas: [
        { letra: "A", texto: "Afastada automaticamente, pois nao houve culpa do motorista." },
        { letra: "B", texto: "Subjetiva, com exigencia de prova de dolo do agente." },
        { letra: "C", texto: "Objetiva, bastando dano e nexo causal com a atividade administrativa." },
        { letra: "D", texto: "Solidaria entre prefeito e agente, sem acao propria contra o Estado." },
        { letra: "E", texto: "Inaplicavel por se tratar de servico de urgencia medica." },
      ],
      correta: "C",
      comentario:
        "Na acao da vitima contra o Estado, a prova central e dano + nexo causal. Dolo ou culpa interessam, em regra, para eventual regresso.",
    },
    {
      id: "darc-q3",
      enunciado: "O direito de regresso do Estado contra o agente causador do dano depende de:",
      alternativas: [
        { letra: "A", texto: "Pagamento da indenizacao, independentemente de culpa ou dolo do agente." },
        { letra: "B", texto: "Comprovacao de dolo ou culpa do agente publico." },
        { letra: "C", texto: "Autorizacao do Poder Legislativo para cada caso concreto." },
        { letra: "D", texto: "Transito em julgado de acao penal condenatoria, como requisito absoluto." },
        { letra: "E", texto: "Manifestacao previa da vitima em favor da regresso." },
      ],
      correta: "B",
      comentario:
        "A Constituicao assegura regresso apenas nos casos de dolo ou culpa do agente, evitando responsabilizacao automatica pessoal.",
    },
    {
      id: "darc-q4",
      enunciado:
        "Complete a regra constitucional: as pessoas juridicas de direito privado prestadoras de servicos publicos responderao pelos danos que seus agentes causarem a terceiros,",
      alternativas: [
        { letra: "A", texto: "desde que haja ordem judicial previa." },
        { letra: "B", texto: "somente quando a vitima for servidora publica." },
        { letra: "C", texto: "assegurado o direito de regresso contra o responsavel nos casos de dolo ou culpa." },
        { letra: "D", texto: "exceto em danos materiais de pequena monta." },
        { letra: "E", texto: "com responsabilidade apenas subsidiaria do Estado." },
      ],
      correta: "C",
      comentario:
        "A literalidade do art. 37, paragrafo 6o, inclui o direito de regresso condicionado a dolo ou culpa do agente.",
    },
    {
      id: "darc-q5",
      enunciado:
        "Em caso de morte de detento por outro preso dentro de unidade prisional, o entendimento predominante reconhece que o Estado:",
      alternativas: [
        { letra: "A", texto: "Nao responde, pois o ato foi praticado por particular." },
        { letra: "B", texto: "Responde objetivamente, em razao do dever de custodia e protecao da integridade fisica." },
        { letra: "C", texto: "Responde apenas se houver dolo do governador." },
        { letra: "D", texto: "Responde apenas por danos materiais, sem danos morais." },
        { letra: "E", texto: "Responde somente se a familia provar culpa grave de carcereiro especifico." },
      ],
      correta: "B",
      comentario:
        "A custodia estatal gera dever especifico de protecao. Havendo dano e nexo com falha do dever de guarda, incide responsabilidade objetiva.",
    },
  ],
  gabaritoComentado: [
    "1) B - A responsabilidade civil estatal, em regra, e objetiva (risco administrativo).",
    "2) C - Dano e nexo causal com atividade administrativa bastam para responsabilizacao do ente perante a vitima.",
    "3) B - A acao regressiva exige prova de dolo ou culpa do agente.",
    "4) C - Texto constitucional: regresso assegurado nos casos de dolo ou culpa.",
    "5) B - No dever de custodia prisional, o entendimento majoritario reconhece responsabilidade objetiva do Estado.",
  ],
  artigosTema: [
    {
      artigo: "Art. 37, paragrafo 6o, da Constituicao Federal",
      leiSeca:
        "As pessoas juridicas de direito publico e as de direito privado prestadoras de servicos publicos responderao pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsavel nos casos de dolo ou culpa.",
      interpretacaoExemplo:
        "Interpretacao: o dispositivo consagra responsabilidade objetiva perante a vitima e preserva regresso contra o agente com dolo ou culpa. Exemplo: hospital publico causa dano por erro de procedimento e o ente publico indeniza o paciente, podendo depois buscar ressarcimento do profissional faltoso.",
      link: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm#art37",
    },
  ],
};

const THEMES_BY_BLOCK: Record<Block["id"], ThemeContent[]> = {
  "bloco-1": [
    THEME_LEITURA_INTERPRETACAO,
    THEME_ORTOGRAFIA_OFICIAL,
    THEME_ACENTUACAO_GRAFICA,
    THEME_PONTUACAO,
    THEME_CLASSES_PALAVRAS,
    THEME_CONCORDANCIA,
    THEME_REGENCIA,
    THEME_CRASE,
    THEME_SINTAXE_ORACAO_PERIODO,
    THEME_COLOCACAO_PRONOMINAL,
  ],
  "bloco-2": [
    THEME_DIREITO_CONSTITUCIONAL_PRINCIPIOS,
    THEME_DIREITO_CONSTITUCIONAL_DIREITOS_GARANTIAS,
    THEME_DIREITO_CONSTITUCIONAL_ORGANIZACAO_ESTADO,
    THEME_DIREITO_CONSTITUCIONAL_ADMINISTRACAO_PUBLICA,
    THEME_DIREITO_PROCESSUAL_CIVIL_JURISDICAO_COMPETENCIA,
    THEME_DIREITO_PROCESSUAL_CIVIL_PRINCIPIOS,
    THEME_DIREITO_PROCESSUAL_CIVIL_SUJEITOS_PROCESSO,
    THEME_DIREITO_PROCESSUAL_CIVIL_ATOS_PROCESSUAIS,
    THEME_DIREITO_PROCESSUAL_CIVIL_PETICAO_INICIAL_PROCEDIMENTOS,
    THEME_DIREITO_PENAL_PRINCIPIOS,
    THEME_DIREITO_PENAL_APLICACAO_LEI_PENAL,
    THEME_DIREITO_PENAL_CRIMES_ADMIN_PUBLICA,
    THEME_DIREITO_ADMINISTRATIVO_ADM_DIRETA_INDIRETA,
    THEME_DIREITO_ADMINISTRATIVO_ATOS_ADMINISTRATIVOS,
    THEME_DIREITO_ADMINISTRATIVO_PODERES_ADMINISTRACAO,
    THEME_DIREITO_ADMINISTRATIVO_AGENTES_PUBLICOS,
    THEME_DIREITO_ADMINISTRATIVO_SERVIDORES_PUBLICOS,
    THEME_DIREITO_ADMINISTRATIVO_RESPONSABILIDADE_CIVIL_ESTADO,
  ],
  "bloco-3": [],
};

const SUBGROUPS_BY_BLOCK: Partial<Record<Block["id"], BlockSubgroup[]>> = {
  "bloco-2": [
    {
      id: "b2-direito-constitucional",
      titulo: "Direito Constitucional",
      descricao: "Sub-bloco com temas estruturantes da Constituicao e leitura guiada por artigo.",
      themeIds: [
        "dc-principios-fundamentais",
        "dc-direitos-garantias",
        "dc-organizacao-estado",
        "dc-administracao-publica",
      ],
    },
    {
      id: "b2-direito-processual-civil",
      titulo: "Direito Processual Civil",
      descricao: "Sub-bloco sobre estrutura do processo civil, jurisdicao e distribuicao de competencia.",
      themeIds: [
        "dpc-jurisdicao-competencia",
        "dpc-principios-processo-civil",
        "dpc-sujeitos-processo",
        "dpc-atos-processuais",
        "dpc-peticao-inicial-procedimentos",
      ],
    },
    {
      id: "b2-direito-penal",
      titulo: "Direito Penal",
      descricao: "Sub-bloco com fundamentos e principios estruturantes do Direito Penal.",
      themeIds: [
        "dp-principios-direito-penal",
        "dp-aplicacao-lei-penal",
        "dp-crimes-administracao-publica",
      ],
    },
    {
      id: "b2-direito-administrativo",
      titulo: "Direito Administrativo",
      descricao: "Sub-bloco com organizacao administrativa, principios e estrutura da administracao publica.",
      themeIds: [
        "da-adm-publica-direta-indireta",
        "da-atos-administrativos",
        "da-poderes-administracao",
        "da-agentes-publicos",
        "da-servidores-publicos",
        "da-responsabilidade-civil-estado",
      ],
    },
  ],
};

const EMPTY_SIMULATED_QUESTIONS: string[] = [];

function normalizeText(value: string) {
  return value.trim().toLowerCase();
}

export default function App() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [logado, setLogado] = useState<string | null>(null);
  const [erroLogin, setErroLogin] = useState("");

  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryUser, setRecoveryUser] = useState("");
  const [recoveryAnswer, setRecoveryAnswer] = useState("");
  const [recoveryAllowed, setRecoveryAllowed] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [recoveryError, setRecoveryError] = useState("");
  const [recoveryInfo, setRecoveryInfo] = useState("");

  const [selectedBlock, setSelectedBlock] = useState<Block["id"] | null>(null);
  const [selectedSubgroupId, setSelectedSubgroupId] = useState<string | null>(null);
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null);
  const [view, setView] = useState<AppView>("home");
  const [themeAnswers, setThemeAnswers] = useState<Record<string, "A" | "B" | "C" | "D" | "E">>({});
  const [themeSubmitted, setThemeSubmitted] = useState(false);

  const [timerEnabled, setTimerEnabled] = useState(false);
  const [simuladoStarted, setSimuladoStarted] = useState(false);
  const [simuladoFinished, setSimuladoFinished] = useState(false);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(5 * 60 * 60);

  const [redacaoText, setRedacaoText] = useState("");
  const [redacaoFeedback, setRedacaoFeedback] = useState<string | null>(null);
  const [redacaoNota, setRedacaoNota] = useState<number | null>(null);

  const selectedBlockData = useMemo(() => BLOCKS.find((block) => block.id === selectedBlock) ?? null, [selectedBlock]);
  const blockSubgroups = useMemo(() => {
    if (!selectedBlock) return [];
    return SUBGROUPS_BY_BLOCK[selectedBlock] ?? [];
  }, [selectedBlock]);

  const visibleThemes = useMemo(() => {
    if (!selectedBlock) return [];

    const themes = THEMES_BY_BLOCK[selectedBlock];
    const subgroups = SUBGROUPS_BY_BLOCK[selectedBlock] ?? [];

    if (subgroups.length === 0) {
      return themes;
    }

    if (!selectedSubgroupId) {
      return [];
    }

    const subgroup = subgroups.find((item) => item.id === selectedSubgroupId);
    if (!subgroup) {
      return [];
    }

    return themes.filter((theme) => subgroup.themeIds.includes(theme.id));
  }, [selectedBlock, selectedSubgroupId]);

  const selectedTheme = useMemo(() => {
    if (!selectedThemeId) return null;
    return visibleThemes.find((theme) => theme.id === selectedThemeId) ?? null;
  }, [selectedThemeId, visibleThemes]);

  const useBlockIIPattern = selectedBlock === "bloco-2" && Boolean(selectedSubgroupId);

  useEffect(() => {
    if (!simuladoStarted || simuladoFinished || !timerEnabled) {
      return;
    }

    const interval = window.setInterval(() => {
      setTimeLeftSeconds((previous) => {
        if (previous <= 1) {
          window.clearInterval(interval);
          setSimuladoFinished(true);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [simuladoStarted, simuladoFinished, timerEnabled]);

  const formattedTime = useMemo(() => {
    const hours = String(Math.floor(timeLeftSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((timeLeftSeconds % 3600) / 60)).padStart(2, "0");
    const seconds = String(timeLeftSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  }, [timeLeftSeconds]);

  function onLogin(event: FormEvent) {
    event.preventDefault();
    const user = users.find((item) => normalizeText(item.usuario) === normalizeText(usuario));

    if (!user || user.senha !== senha) {
      setErroLogin("Senha incorreta");
      return;
    }

    setErroLogin("");
    setLogado(user.usuario);
  }

  function onValidateRecovery() {
    setRecoveryError("");
    setRecoveryInfo("");

    if (!recoveryUser.trim()) {
      setRecoveryError("Senha incorreta");
      return;
    }

    const userExists = users.some((item) => normalizeText(item.usuario) === normalizeText(recoveryUser));
    if (!userExists || recoveryAnswer.trim() !== RECOVERY_ANSWER) {
      setRecoveryError("Senha incorreta");
      return;
    }

    setRecoveryAllowed(true);
    setRecoveryInfo("Validacao concluida. Defina uma nova senha.");
  }

  function onChangePassword() {
    setRecoveryError("");
    setRecoveryInfo("");

    if (!recoveryAllowed || !newPassword.trim()) {
      setRecoveryError("Senha incorreta");
      return;
    }

    setUsers((prev) =>
      prev.map((item) =>
        normalizeText(item.usuario) === normalizeText(recoveryUser)
          ? {
              ...item,
              senha: newPassword,
            }
          : item,
      ),
    );

    setRecoveryInfo("Senha alterada com sucesso.");
    setShowRecovery(false);
    setRecoveryAllowed(false);
    setRecoveryUser("");
    setRecoveryAnswer("");
    setNewPassword("");
  }

  function logout() {
    setLogado(null);
    setUsuario("");
    setSenha("");
    setSelectedBlock(null);
    setSelectedSubgroupId(null);
    setSelectedThemeId(null);
    setThemeAnswers({});
    setThemeSubmitted(false);
    setView("home");
  }

  function onSelectBlock(blockId: Block["id"]) {
    setSelectedBlock(blockId);
    setSelectedSubgroupId(null);
    setSelectedThemeId(null);
    setThemeAnswers({});
    setThemeSubmitted(false);
  }

  function onSelectSubgroup(subgroupId: string) {
    setSelectedSubgroupId(subgroupId);
    setSelectedThemeId(null);
    setThemeAnswers({});
    setThemeSubmitted(false);
  }

  function onSelectTheme(themeId: string) {
    setSelectedThemeId(themeId);
    setThemeAnswers({});
    setThemeSubmitted(false);
  }

  function onThemeAnswer(questionId: string, letter: "A" | "B" | "C" | "D" | "E") {
    if (themeSubmitted) return;
    setThemeAnswers((prev) => ({ ...prev, [questionId]: letter }));
  }

  function onSubmitThemeQuestions() {
    setThemeSubmitted(true);
  }

  const themeScore = useMemo(() => {
    if (!selectedTheme) return 0;
    return selectedTheme.questoes.reduce((sum, question) => (themeAnswers[question.id] === question.correta ? sum + 1 : sum), 0);
  }, [selectedTheme, themeAnswers]);

  function formatReadableText(text: string) {
    const cleaned = text
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/([,.;:!?])([^\s])/g, "$1 $2")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleaned) return "";
    return /[.!?:]$/.test(cleaned) ? cleaned : `${cleaned}.`;
  }

  function startSimulado() {
    setSimuladoStarted(true);
    setSimuladoFinished(false);
    setTimeLeftSeconds(5 * 60 * 60);
  }

  function finishSimulado() {
    setSimuladoFinished(true);
  }

  function avaliarRedacao() {
    const cleanText = redacaoText.trim();
    if (!cleanText) {
      setRedacaoNota(0);
      setRedacaoFeedback("Nenhum texto informado. Escreva sua redacao para liberar a avaliacao.");
      return;
    }

    const words = cleanText.split(/\s+/).filter(Boolean).length;
    const baseScore = Math.min(30, Math.max(8, Math.round(words / 15)));
    setRedacaoNota(baseScore);
    setRedacaoFeedback(
      "Logica de correcao restaurada. Este modo esta vazio por enquanto e usa avaliacao inicial por extensao/coerencia geral. Depois podemos plugar rubricas completas.",
    );
  }

  if (!logado) {
    return (
      <main className="min-h-screen bg-black px-4 text-zinc-100">
        <div className="mx-auto flex min-h-screen w-full max-w-xl items-center justify-center">
          <div className="w-full space-y-6 border border-amber-700/60 bg-[#02060f] p-8">
            <div className="text-center">
              <div className="text-4xl text-amber-400">⚖</div>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-zinc-400">Desenvolvido por Leonardo Sullivan</p>
              <h1 className="mt-4 text-4xl font-bold text-amber-300">Sistema de Estudos TJSP</h1>
            </div>

            <form className="space-y-3" onSubmit={onLogin}>
              <input
                value={usuario}
                onChange={(event) => setUsuario(event.target.value)}
                className="w-full border border-amber-700 bg-black px-4 py-3 outline-none placeholder:text-zinc-500 focus:border-amber-400"
                placeholder="Usuario"
              />
              <input
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                type="password"
                className="w-full border border-amber-700 bg-black px-4 py-3 outline-none placeholder:text-zinc-500 focus:border-amber-400"
                placeholder="Senha"
              />
              {erroLogin && <p className="text-sm text-red-500">{erroLogin}</p>}
              <button className="w-full bg-amber-500 px-4 py-3 font-semibold text-black hover:bg-amber-400">Entrar</button>
            </form>

            <div>
              <button
                onClick={() => {
                  setShowRecovery((prev) => !prev);
                  setRecoveryError("");
                  setRecoveryInfo("");
                }}
                className="text-xs text-zinc-400 underline hover:text-amber-300"
              >
                Esqueci a senha
              </button>

              {showRecovery && (
                <div className="mt-3 space-y-3 border border-amber-700/60 bg-[#0a0f1c] p-4">
                  <input
                    value={recoveryUser}
                    onChange={(event) => setRecoveryUser(event.target.value)}
                    className="w-full border border-amber-700 bg-black px-3 py-2 outline-none focus:border-amber-400"
                    placeholder="Seu nome de usuario *"
                  />
                  <p className="text-sm text-zinc-200">Qual a data mais especial do mundo?</p>
                  <input
                    value={recoveryAnswer}
                    onChange={(event) => setRecoveryAnswer(event.target.value)}
                    className="w-full border border-amber-700 bg-black px-3 py-2 outline-none focus:border-amber-400"
                    placeholder="Resposta"
                  />
                  {!recoveryAllowed && (
                    <button onClick={onValidateRecovery} className="border border-amber-500 px-3 py-2 text-sm hover:bg-amber-500/10">
                      Validar
                    </button>
                  )}

                  {recoveryAllowed && (
                    <div className="space-y-2">
                      <input
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                        className="w-full border border-amber-700 bg-black px-3 py-2 outline-none focus:border-amber-400"
                        type="password"
                        placeholder="Nova senha"
                      />
                      <button onClick={onChangePassword} className="border border-amber-500 px-3 py-2 text-sm hover:bg-amber-500/10">
                        Alterar senha
                      </button>
                    </div>
                  )}

                  {recoveryError && <p className="text-sm text-red-500">{recoveryError}</p>}
                  {recoveryInfo && <p className="text-sm text-emerald-400">{recoveryInfo}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#05070d] text-zinc-100">
      <header className="border-b border-amber-700/50 bg-[#111827] px-6 py-4">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Desenvolvido por Leonardo Sullivan</p>
            <h1 className="mt-1 text-3xl font-bold text-amber-300">Sistema de Estudos TJSP</h1>
          </div>
          <div className="text-right">
            <p className="text-zinc-200">Bem-vindo, {logado}!</p>
            <button onClick={logout} className="mt-2 border border-red-500 px-3 py-1 text-red-400 hover:bg-red-500/10">
              Sair
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto w-full max-w-6xl space-y-5 px-6 py-8">
        <div className="grid gap-3 md:grid-cols-2">
          <button
            onClick={() => setView("redacao")}
            className={`border-2 px-4 py-4 text-lg font-semibold transition ${
              view === "redacao" ? "border-amber-300 bg-amber-500/10 text-amber-100" : "border-amber-600 hover:border-amber-300"
            }`}
          >
            Simulador de Redacao
          </button>
          <button
            onClick={() => setView("simulado")}
            className={`border-2 px-4 py-4 text-lg font-semibold transition ${
              view === "simulado" ? "border-amber-300 bg-amber-500/10 text-amber-100" : "border-amber-600 hover:border-amber-300"
            }`}
          >
            Simulador de Prova
          </button>
        </div>

        {view === "simulado" && (
          <div className="space-y-4 border border-amber-700/60 bg-[#0f1728] p-5">
            <h2 className="text-2xl font-bold text-amber-200">Simulador de Prova (estrutura restaurada)</h2>
            <p className="text-zinc-300">Fluxo do simulado restaurado. O banco de questoes ainda esta vazio, conforme solicitado.</p>

            <label className="flex items-center gap-2 text-sm text-zinc-200">
              <input type="checkbox" checked={timerEnabled} onChange={(e) => setTimerEnabled(e.target.checked)} />
              Ativar temporizador oficial (5h)
            </label>

            {!simuladoStarted ? (
              <button onClick={startSimulado} className="border border-amber-500 px-4 py-2 hover:bg-amber-500/10">
                Iniciar simulado
              </button>
            ) : (
              <div className="space-y-3">
                {timerEnabled && <p className="text-lg font-semibold text-amber-200">Tempo restante: {formattedTime}</p>}
                <p className="text-zinc-300">Questoes carregadas: {EMPTY_SIMULATED_QUESTIONS.length}</p>

                {!simuladoFinished ? (
                  <button onClick={finishSimulado} className="border border-amber-500 px-4 py-2 hover:bg-amber-500/10">
                    Finalizar tentativa
                  </button>
                ) : (
                  <div className="border border-emerald-500/50 bg-emerald-900/20 p-3">
                    <p className="font-semibold text-emerald-300">Tentativa finalizada</p>
                    <p className="text-sm text-zinc-200">Resultado: simulador ativo, mas sem questoes no momento.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {view === "redacao" && (
          <div className="space-y-4 border border-amber-700/60 bg-[#0f1728] p-5">
            <h2 className="text-2xl font-bold text-amber-200">Simulador de Redacao (estrutura restaurada)</h2>
            <p className="text-zinc-300">Escreva sua redacao abaixo. A logica de avaliacao esta ativa e pode ser expandida depois.</p>
            <textarea
              value={redacaoText}
              onChange={(e) => setRedacaoText(e.target.value)}
              className="min-h-56 w-full border border-amber-700 bg-[#060b18] p-3 outline-none focus:border-amber-400"
              placeholder="Digite sua redacao aqui..."
            />
            <button onClick={avaliarRedacao} className="border border-amber-500 px-4 py-2 hover:bg-amber-500/10">
              Corrigir redacao
            </button>
            {redacaoNota !== null && (
              <div className="border border-emerald-500/50 bg-emerald-900/20 p-3">
                <p className="font-semibold text-emerald-300">Nota estimada: {redacaoNota}/30</p>
                {redacaoFeedback && <p className="mt-1 text-sm text-zinc-200">{redacaoFeedback}</p>}
              </div>
            )}
          </div>
        )}

        {view === "home" && (
          <>
        <h2 className="text-3xl font-bold text-amber-200">Escolha o bloco de estudo</h2>

        <div className="grid gap-3 md:grid-cols-3">
          {BLOCKS.map((block) => (
            <button
              key={block.id}
              onClick={() => onSelectBlock(block.id)}
              className={`border-2 px-4 py-6 text-lg font-semibold transition ${
                selectedBlock === block.id ? "border-amber-300 bg-amber-500/10 text-amber-100" : "border-amber-600 hover:border-amber-300"
              }`}
            >
              {block.titulo}
            </button>
          ))}
        </div>

        {selectedBlockData && (
          <div className="border border-amber-700/60 bg-[#0f1728] p-5">
            <h3 className="text-2xl font-semibold text-amber-200">{selectedBlockData.titulo}</h3>
            <p className="mt-2 text-zinc-200">{selectedBlockData.subtitulo}</p>

            {THEMES_BY_BLOCK[selectedBlockData.id].length > 0 ? (
              <div className="mt-4 space-y-4">
                {blockSubgroups.length > 0 && (
                  <>
                    {selectedBlockData.id === "bloco-2" ? (
                      <div className="space-y-3">
                        <p className="text-zinc-200">Sub-blocos de estudo:</p>
                        <div className="grid gap-4 md:grid-cols-1">
                          {blockSubgroups.map((subgroup) => (
                            <button
                              key={subgroup.id}
                              onClick={() => onSelectSubgroup(subgroup.id)}
                              className={`group border p-4 text-left transition ${
                                selectedSubgroupId === subgroup.id
                                  ? "border-amber-300 bg-amber-500/10"
                                  : "border-amber-700/70 hover:border-amber-300"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-4">
                                <div className="space-y-1">
                                  <p className="text-xs uppercase tracking-[0.14em] text-zinc-400">Sub-bloco</p>
                                  <p className="text-lg font-semibold text-amber-100">{subgroup.titulo}</p>
                                  {subgroup.descricao && <p className="text-sm text-zinc-300">{subgroup.descricao}</p>}
                                </div>
                                <div className="text-right">
                                  <p className="text-xs text-zinc-400">Temas</p>
                                  <p className="text-xl font-bold text-amber-200">{subgroup.themeIds.length}</p>
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-zinc-200">Categorias deste bloco:</p>
                        <div className="grid gap-3 md:grid-cols-2">
                          {blockSubgroups.map((subgroup) => (
                            <button
                              key={subgroup.id}
                              onClick={() => onSelectSubgroup(subgroup.id)}
                              className={`border px-4 py-3 text-left transition ${
                                selectedSubgroupId === subgroup.id
                                  ? "border-amber-300 bg-amber-500/10 text-amber-100"
                                  : "border-amber-700/70 hover:border-amber-300"
                              }`}
                            >
                              <p className="font-semibold">{subgroup.titulo}</p>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}

                {(blockSubgroups.length === 0 || selectedSubgroupId) && (
                  <>
                    <p className="text-zinc-200">Temas deste bloco:</p>
                    <div className="grid gap-3 md:grid-cols-2">
                      {visibleThemes.map((theme) => (
                        <button
                          key={theme.id}
                          onClick={() => onSelectTheme(theme.id)}
                          className={`border px-4 py-3 text-left transition ${
                            selectedThemeId === theme.id
                              ? "border-amber-300 bg-amber-500/10 text-amber-100"
                              : "border-amber-700/70 hover:border-amber-300"
                          }`}
                        >
                          <p className="font-semibold">{theme.titulo}</p>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {selectedTheme && (
                  <div className="space-y-4 border border-amber-700/60 bg-[#0a1120] p-4">
                    <h4 className="text-xl font-bold text-amber-200">{selectedTheme.titulo}</h4>

                    <div className="space-y-2 border border-amber-700/50 bg-[#07101d] p-3">
                      <p className="font-semibold text-amber-100">{useBlockIIPattern ? "O que e?" : "1) O que e?"}</p>
                      <p className="text-zinc-200 leading-relaxed">{formatReadableText(selectedTheme.oQueE)}</p>
                    </div>

                    <div className="space-y-2 border border-amber-700/50 bg-[#07101d] p-3">
                      <p className="font-semibold text-amber-100">
                        {useBlockIIPattern ? "Para que serve?" : selectedTheme.secao2Titulo ?? "2) Aplicacoes do tema"}
                      </p>
                      <ul className="list-disc space-y-1 pl-6 text-zinc-200">
                        {selectedTheme.diaADia.map((item) => (
                          <li key={item} className="leading-relaxed">
                            {formatReadableText(item)}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 border border-amber-700/50 bg-[#07101d] p-3">
                      <p className="font-semibold text-amber-100">{useBlockIIPattern ? "Exemplo:" : "3) Exemplo pratico (estilo Vunesp)"}</p>
                      <p className="text-zinc-200 leading-relaxed">Texto: {formatReadableText(selectedTheme.exemploTexto)}</p>
                      <p className="text-zinc-200 leading-relaxed">{formatReadableText(selectedTheme.exemploCompreensao)}</p>
                      <p className="text-zinc-200 leading-relaxed">{formatReadableText(selectedTheme.exemploInterpretacao)}</p>
                    </div>

                    {useBlockIIPattern && selectedTheme.artigosTema && selectedTheme.artigosTema.length > 0 && (
                      <div className="space-y-3 border border-amber-700/50 bg-[#07101d] p-3">
                        <p className="text-lg font-semibold text-amber-100">Artigos desse tema:</p>

                        <div className="space-y-3">
                          {selectedTheme.artigosTema.map((artigo) => (
                            <div key={artigo.artigo} className="space-y-2 border border-amber-700/50 bg-[#050b17] p-3">
                              <p className="font-semibold text-amber-200">{artigo.artigo}</p>

                              <p className="font-semibold text-amber-100">O que esta escrito na lei seca desses artigos:</p>
                              <p className="text-zinc-200 leading-relaxed">{formatReadableText(artigo.leiSeca)}</p>

                              <p className="font-semibold text-amber-100">Interpretacao e exemplo dos artigos:</p>
                              <p className="text-zinc-200 leading-relaxed">{formatReadableText(artigo.interpretacaoExemplo)}</p>

                              {artigo.link && (
                                <a
                                  href={artigo.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-block border border-amber-500 px-3 py-1 text-sm text-amber-100 hover:bg-amber-500/10"
                                >
                                  Abrir artigo na lei seca
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="space-y-3 border border-amber-700/50 bg-[#07101d] p-3">
                      <p className="text-lg font-semibold text-amber-100">
                        {useBlockIIPattern && selectedTheme.artigosTema && selectedTheme.artigosTema.length > 0
                          ? "Questoes estilo Vunesp (simulado)"
                          : "4) Questoes estilo Vunesp (simulado)"}
                      </p>
                      <p className="text-zinc-200 leading-relaxed">Texto-base: "{formatReadableText(selectedTheme.textoBaseQuestoes)}"</p>

                      <div className="space-y-3">
                        {selectedTheme.questoes.map((question, index) => {
                          const selected = themeAnswers[question.id];
                          const acertou = selected === question.correta;
                          return (
                            <div key={question.id} className="border border-amber-700/60 p-3">
                              <p className="font-semibold text-zinc-100">
                                 Questao {String(index + 1).padStart(2, "0")} - {formatReadableText(question.enunciado)}
                              </p>

                              <div className="mt-2 space-y-2">
                                {question.alternativas.map((option) => {
                                  const isMarked = selected === option.letra;
                                  const isCorrectOption = option.letra === question.correta;
                                  const optionState = !themeSubmitted
                                    ? "border-zinc-700"
                                    : isCorrectOption
                                    ? "border-emerald-500 bg-emerald-900/25"
                                    : isMarked && !isCorrectOption
                                    ? "border-red-500 bg-red-900/25"
                                    : "border-zinc-700";

                                  return (
                                    <label key={option.letra} className={`flex cursor-pointer items-start gap-2 border px-3 py-2 ${optionState}`}>
                                      <input
                                        type="radio"
                                        name={question.id}
                                        checked={isMarked}
                                        onChange={() => onThemeAnswer(question.id, option.letra)}
                                        disabled={themeSubmitted}
                                      />
                                      <span>
                                         <strong>{option.letra})</strong> {formatReadableText(option.texto)}
                                      </span>
                                    </label>
                                  );
                                })}
                              </div>

                              {themeSubmitted && (
                                <p className={`mt-2 text-sm ${acertou ? "text-emerald-300" : "text-red-300"}`}>
                                  {acertou ? "Correta." : `Incorreta. Gabarito: ${question.correta}.`} {formatReadableText(question.comentario)}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {!themeSubmitted ? (
                        <button onClick={onSubmitThemeQuestions} className="border border-amber-500 px-4 py-2 hover:bg-amber-500/10">
                          Corrigir questoes
                        </button>
                      ) : (
                        <div className="border border-emerald-500/50 bg-emerald-900/20 p-3">
                          <p className="font-semibold text-emerald-300">
                            Gabarito comentado: {themeScore}/{selectedTheme.questoes.length}
                          </p>
                          <ol className="mt-2 list-decimal space-y-1 pl-6 text-zinc-200">
                            {selectedTheme.gabaritoComentado.map((item) => (
                              <li key={item}>{formatReadableText(item)}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="mt-4 text-zinc-300">Este bloco esta sem materias no momento.</p>
            )}
          </div>
        )}
          </>
        )}
      </section>
    </main>
  );
}
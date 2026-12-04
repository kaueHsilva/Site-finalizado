/* =====================================================================
   MEMÓRIA & RESISTÊNCIA — Base de conteúdo
   ---------------------------------------------------------------------
   Este arquivo centraliza TODO o conteúdo dinâmico do site:

     1. MARCOS    → nós da linha do tempo interativa
     2. PESSOAS   → cards + modal da galeria de personalidades
     3. CITACOES  → mural de vozes (carrossel de citações)
     4. QUIZ      → perguntas, alternativas e curiosidades do quiz

   Quer editar textos, incluir uma pessoa ou trocar uma pergunta?
   Altere APENAS este arquivo — o js/app.js cuida do comportamento.
   ===================================================================== */

/* ------------------------------------------------------------------
   1 · MARCOS — Linha do tempo
   Campos:
     ano      → rótulo curto exibido no nó (ex.: "1888")
     rotulo   → período/década (ex.: "Século XIX")
     titulo   → nome do marco
     texto    → descrição do evento
     destaque → fato curioso/complementar em destaque
   ------------------------------------------------------------------ */
const MARCOS = [
  {
    ano: "c. 1605",
    rotulo: "Século XVII",
    titulo: "Nasce o Quilombo dos Palmares",
    texto:
      "Na Serra da Barriga, no atual Alagoas, pessoas fugidas da escravidão erguem " +
      "mocambos e formam o maior quilombo das Américas. No auge, entre 11 mil e 20 mil " +
      "habitantes vivem em aldeias com roças, feiras e organização militar própria — " +
      "um território de liberdade plantado no coração da colônia escravista.",
    destaque:
      "Palmares resistiu por quase um século a dezenas de expedições militares " +
      "holandesas e portuguesas."
  },
  {
    ano: "1695",
    rotulo: "Século XVII",
    titulo: "20 de novembro: a morte de Zumbi",
    texto:
      "Zumbi, sequestrado criança e criado por um padre, fugiu aos 15 anos e voltou " +
      "para liderar a defesa do quilombo. Palmares cai em fevereiro de 1694; em 20 de " +
      "novembro de 1695, Zumbi é morto numa emboscada. A data não encerra a luta: " +
      "séculos depois, ela se torna o Dia Nacional de Zumbi e da Consciência Negra.",
    destaque:
      "Zumbi recusou acordos que devolvessem pessoas escravizadas aos senhores — " +
      "para ele, liberdade não se negociava."
  },
  {
    ano: "1888",
    rotulo: "Século XIX",
    titulo: "Lei Áurea: abolição sem reparação",
    texto:
      "Em 13 de maio, a Lei Áurea extingue a escravidão no Brasil — o último país " +
      "das Américas a fazê-lo. Mas não houve terra, indenização ou política de " +
      "integração: a população negra entra na República começando do nada, nas " +
      "piores condições de trabalho e moradia. O movimento negro rebate: 13 de maio " +
      "não é festa, é luta — e lembrança.",
    destaque:
      "A abolição sem reparação legou às gerações seguintes a desigualdade " +
      "que o país segue combatendo."
  },
  {
    ano: "1931",
    rotulo: "Década de 1930",
    titulo: "Frente Negra Brasileira",
    texto:
      "Fundada em 16 de setembro em São Paulo, a FNB é a primeira organização negra " +
      "de massas da era moderna: jornal próprio (A Voz da Raça), escola, cursos " +
      "profissionalizantes, assistência jurídica, teatro e até time de futebol. " +
      "Em 1936, transforma-se em partido político — e em 1937 o Estado Novo a fecha.",
    destaque:
      "De associação a partido, a FNB provou que a comunidade negra podia — " +
      "e devia — se organizar em massa."
  },
  {
    ano: "1944",
    rotulo: "Década de 1940",
    titulo: "Teatro Experimental do Negro",
    texto:
      "Abdias do Nascimento funda no Rio de Janeiro o TEN, que forma atores negros " +
      "(antes confinados a papéis caricatos), encena clássicos e debates e publica " +
      "a revista Quilombo. Arte, cultura e política negras passam a andar juntas — " +
      "e a moldurar as gerações seguintes do movimento.",
    destaque:
      "Do TEN saíram atrizes como Ruth de Souza e a ideia-força de que a cultura " +
      "é território de luta."
  },
  {
    ano: "1951",
    rotulo: "Década de 1950",
    titulo: "Lei Afonso Arinos",
    texto:
      "Depois do caso da companhia de dança de Katherine Dunham — impedida de se " +
      "hospedar em um hotel por ser negra —, o Congresso aprova a Lei nº 1.390, " +
      "tornando a discriminação racial uma contravenção penal. Simbólica e pouco " +
      "aplicada, a lei ainda assim foi a primeira a dar nome jurídico ao racismo " +
      "no Brasil.",
    destaque:
      "A lei virou marco: pela primeira vez, discriminar por cor era crime — " +
      "ainda que no papel."
  },
  {
    ano: "1978",
    rotulo: "Década de 1970",
    titulo: "Movimento Negro Unificado",
    texto:
      "Após o assassinato, sob tortura, do operário negro Robson Silveira numa cela " +
      "de polícia em São Paulo, grupos negros se unem em 18 de junho. Em 7 de julho, " +
      "o MNU se apresenta publicamente nas escadarias do Teatro Municipal — justamente " +
      "quando a ditadura comemorava os 90 anos da Abolição. Nasce a maior organização " +
      "negra da geração, que unifica lutas, jornais e a data de 20 de novembro.",
    destaque:
      "O MNU trocou o elogio à 'democracia racial' pela denúncia do racismo — " +
      "e nunca mais se voltou atrás."
  },
  {
    ano: "1988",
    rotulo: "Década de 1980",
    titulo: "Constituição Cidadã",
    texto:
      "No centenário da Abolição, a nova Constituição torna o racismo crime " +
      "inafiançável e imprescritível (art. 5º) e reconhece, no artigo 68 do ADCT, " +
      "o direito das comunidades remanescentes de quilombos às suas terras. Séculos " +
      "de organização viram, enfim, o racismo entrar na lei maior do país.",
    destaque:
      "O artigo 68 abriu caminho para a titulação de territórios quilombolas " +
      "que segue até hoje."
  },
  {
    ano: "1995",
    rotulo: "Década de 1990",
    titulo: "Marcha do Zumbi dos Palmares",
    texto:
      "Em 20 de novembro, milhares de ativistas de todo o país marcham em Brasília " +
      "pelos 300 anos da morte de Zumbi e entregam ao governo um programa de " +
      "combate ao racismo. A marcha consolida o 20 de novembro como data nacional " +
      "de consciência e mobilização negra.",
    destaque:
      "Do asfalto de Brasília, a marcha ecoou a pergunta que segue atual: " +
      "Zumbi morreu, mas os quilombos terminaram?"
  },
  {
    ano: "2003",
    rotulo: "Anos 2000",
    titulo: "Lei 10.639: a África na escola",
    texto:
      "A lei torna obrigatório o ensino de história e cultura afro-brasileira e " +
      "africana em todas as escolas do país — resposta a décadas de luta do " +
      "movimento negro por uma educação antirracista. Em 2008, a Lei 11.645 " +
      "estende a obrigatoriedade às culturas dos povos indígenas.",
    destaque:
      "A história que faltava nos livros didáticos passou a ser direito de " +
      "todas as crianças."
  },
  {
    ano: "2023",
    rotulo: "Anos 2020",
    titulo: "20 de novembro vira feriado nacional",
    texto:
      "A Lei nº 14.759 transforma o Dia Nacional de Zumbi e da Consciência Negra " +
      "em feriado civil nacional — o primeiro dedicado à memória e à luta do povo " +
      "negro. A data nasceu em 1971, quando o poeta Oliveira Silveira e o grupo " +
      "Palmares a inauguraram em Porto Alegre, contrapondo o 20 de novembro ao " +
      "13 de maio oficial.",
    destaque:
      "De celebração local de 1971 a feriado nacional: meio século de luta " +
      "virou calendário."
  }
];

/* ------------------------------------------------------------------
   2 · PESSOAS — Galeria de personalidades
   Campos:
     nome / datas / papel  → identificação no card
     foto                 → caminho da fotografia em assets/fotos/
                             (se faltar, o app.js desenha o retrato
                             geométrico em SVG como reserva)
     areas                 → chaves de filtro: "politica",
                             "literatura", "arte", "ciencia"
     bio                   → biografia exibida no modal
     citacao              → { texto, nota } OU null (sem citação
                             documentada — o modal mostra só o legado)
     legado                → caixa "Legado" do modal
     paleta                → índice (0–4) da paleta de cores do retrato
                             geométrico em SVG gerado no app.js
   ------------------------------------------------------------------ */
const PESSOAS = [
  {
    nome: "Zumbi dos Palmares",
    foto: "assets/fotos/zumbi-dos-palmares.jpg",
    datas: "c. 1655–1695",
    papel: "Líder do Quilombo dos Palmares",
    areas: ["politica"],
    bio:
      "Nascido livre em Palmares, foi sequestrado ainda criança e entregue a um " +
      "padre, que o criou e o batizou como Francisco. Aos 15 anos, fugiu e voltou " +
      "ao quilombo, onde se tornou seu maior estrategista, resistindo às " +
      "expedições holandesas e portuguesas que cercavam a Serra da Barriga.",
    citacao: null,
    legado:
      "Morto em 20 de novembro de 1695, virou o símbolo máximo da resistência " +
      "negra no Brasil: o Dia Nacional da Consciência Negra é também o Dia de Zumbi.",
    paleta: 0
  },
  {
    nome: "Dandara",
    foto: "assets/fotos/dandara.jpg",
    datas: "Século XVII",
    papel: "Guerreira de Palmares",
    areas: ["politica"],
    bio:
      "Dandara existe sobretudo na tradição oral e na literatura — como no romance " +
      "Ganga-Zumba (1962), de João Felício dos Santos — e isso também diz algo: a " +
      "história oficial raramente registrou as mulheres negras que lutaram. Conhecida " +
      "como guerreira e estrategista, participou da defesa do quilombo ao lado de " +
      "Zumbi, dominando capoeira e armas.",
    citacao: null,
    legado:
      "Hoje, Dandara dá nome a leis e projetos de combate ao racismo e vive no " +
      "imaginário popular como símbolo da liderança feminina negra — lembrada pelo " +
      "que a história quase apagou.",
    paleta: 1
  },
  {
    nome: "Luís Gama",
    foto: "assets/fotos/luis-gama.jpg",
    datas: "1830–1882",
    papel: "Advogado dos escravos",
    areas: ["politica", "literatura"],
    bio:
      "Filho da africana livre Luiza Mahin, foi vendido como escravo pelo próprio " +
      "pai, aos 10 anos, para cobrir dívidas de jogo. Conquistou de volta a " +
      "liberdade, tornou-se tipógrafo, jornalista e poeta — e, sem diploma, que lhe " +
      "foi negado, atuou como advogado popular libertando, estima-se, mais de 500 " +
      "pessoas escravizadas nos tribunais.",
    citacao: {
      texto: "O escravo que mata o senhor, seja em que circunstâncias for, age em legítima defesa.",
      nota: "Frase atribuída, reverberada pela imprensa abolicionista"
    },
    legado:
      "É reverenciado como patrono da advocacia popular dos direitos humanos no " +
      "Brasil; sua vida — da cela ao palanque — é a própria definição de resistência.",
    paleta: 2
  },
  {
    nome: "André Rebouças",
    foto: "assets/fotos/andre-reboucas.jpg",
    datas: "1838–1898",
    papel: "Engenheiro e abolicionista",
    areas: ["ciencia"],
    bio:
      "Engenheiro formado na Escola Militar, projetou portos, estradas e obras " +
      "hidráulicas por todo o Brasil — e colocou toda essa competência técnica a " +
      "serviço de uma causa impopular entre as elites: a abolição. Na Academia de " +
      "Ciências, defendia que a liberdade sem acesso à terra seria apenas meia " +
      "liberdade para os ex-escravizados.",
    citacao: null,
    legado:
      "Acompanhou D. Pedro II no exílio após a Proclamação da República e morreu " +
      "em Funchal, em 1898. Para ele, abolição sem terra era meia liberdade — " +
      "debate que segue atual.",
    paleta: 3
  },
  {
    nome: "Juliano Moreira",
    foto: "assets/fotos/juliano-moreira.jpg",
    datas: "1872–1933",
    papel: "Psiquiatra pioneiro",
    areas: ["ciencia"],
    bio:
      "Baiano, formou-se em Medicina muito jovem e tornou-se um dos pais da " +
      "psiquiatria brasileira. Dirigiu por décadas o Hospício Nacional, no Rio de " +
      "Janeiro, humanizando o tratamento das pessoas com sofrimento mental e " +
      "combatendo o uso científico da ideia de 'raça'.",
    citacao: null,
    legado:
      "Pioneiro ao separar sofrimento mental de 'raça' e criminalidade, formou " +
      "gerações de médicos e segue estudado como referência da medicina social.",
    paleta: 4
  },
  {
    nome: "Machado de Assis",
    foto: "assets/fotos/machado-de-assis.jpg",
    datas: "1839–1908",
    papel: "Escritor e fundador da ABL",
    areas: ["literatura"],
    bio:
      "Neto de alforriados e filho de lavadeira, aprendeu francês, grego e latim " +
      "praticamente sozinho, enquanto trabalhava como tipógrafo. Torceu os romances " +
      "brasileiros para dentro da cabeça dos personagens: ironia, dúvida e memória " +
      "nunca mais foram as mesmas depois de Brás Cubas e Bento Santiago.",
    citacao: {
      texto: "Cada qual sabe amar a seu modo; o modo, pouco importa; o essencial é que saiba amar.",
      nota: "Memórias Póstumas de Brás Cubas (1881)"
    },
    legado:
      "Primeiro presidente da Academia Brasileira de Letras, é o nome maior das " +
      "letras nacionais — e escreveu para a esposa Carolina um dos mais lindos " +
      "poemas de amor da língua portuguesa.",
    paleta: 0
  },
  {
    nome: "Carolina Maria de Jesus",
    foto: "assets/fotos/carolina-maria-de-jesus.jpg",
    datas: "1914–1977",
    papel: "Escritora de 'Quarto de Despejo'",
    areas: ["literatura"],
    bio:
      "Mineira de Sacramento, migrou para São Paulo e viveu na favela do Canindé " +
      "com os três filhos, catando papel para vender. Anotava o cotidiano em " +
      "cadernos achados no lixo — um desses diários virou Quarto de Despejo (1960), " +
      "best-seller imediato traduzido para mais de dez idiomas.",
    citacao: {
      texto: "Quem inventou a fome são os que comem.",
      nota: "Quarto de Despejo (1960)"
    },
    legado:
      "Primeira autora negra a alcançar tal projeção editorial no Brasil. Deixou " +
      "ainda Diário de Bitita e Casa de Alvenaria — obra essencial para pensar " +
      "fome, gênero e cidade.",
    paleta: 1
  },
  {
    nome: "Laudelina de Campos Melo",
    foto: "assets/fotos/laudelina-de-campos-melo.jpg",
    datas: "1904–1991",
    papel: "Sindicalista das domésticas",
    areas: ["politica"],
    bio:
      "Filha de uma empregada doméstica, trabalhava desde a infância. Em 1936, em " +
      "Sorocaba, fundou a que é considerada a primeira associação de trabalhadoras " +
      "domésticas do Brasil — numa época em que a profissão, majoritariamente " +
      "negra, não tinha qualquer direito trabalhista.",
    citacao: null,
    legado:
      "Repetiu a organização em São Paulo e Santos e inspirou a geração que " +
      "conquistaria, décadas depois, a carteira assinada para as domésticas. " +
      "Hoje dá nome a escolas e prêmios de luta.",
    paleta: 2
  },
  {
    nome: "Aleijadinho",
    foto: "assets/fotos/aleijadinho.jpg",
    datas: "1738–1814",
    papel: "Escultor do barroco mineiro",
    areas: ["arte"],
    bio:
      "Filho do mestre de obras português Manoel Francisco Lisboa e de uma mulher " +
      "africana escravizada, aprendeu desenho e entalho na oficina do pai, em Vila " +
      "Rica. Uma doença degenerativa — possivelmente hanseníase — tirou-lhe aos " +
      "poucos os dedos e os movimentos; passou a trabalhar com as ferramentas " +
      "amarradas às mãos.",
    citacao: null,
    legado:
      "Os Doze Profetas de Congonhas e a fachada da igreja de São Francisco de " +
      "Assis, em Ouro Preto, seguem entre as maiores obras da arte brasileira — " +
      "feitas por um corpo que a doença não dobrou.",
    paleta: 3
  },
  {
    nome: "Elza Soares",
    foto: "assets/fotos/elza-soares.jpg",
    datas: "1930–2022",
    papel: "Cantora, a voz do planeta Fome",
    areas: ["arte"],
    bio:
      "Criada na favela da Moça Bonita, no Rio de Janeiro, estreou ainda adolescente " +
      "em concurso de rádio e nunca mais parou: atravessou samba, bossa, MPB e " +
      "vanguarda com a rouquidão mais reconhecível do país — e uma entrega vocal " +
      "que ia do lamento ao estridor sem pedir licença.",
    citacao: {
      texto: "Nasci negra, me orgulho de ser uma mulher negra, por ter vencido. Sou negra e maravilhosa.",
      nota: "Em entrevista"
    },
    legado:
      "Nos anos 2010 reinventou-se com discos que uniram samba, ruído e crítica " +
      "social — como A Mulher do Fim do Mundo (2015) —, tornando-se ícone de novas " +
      "gerações e do orgulho negro.",
    paleta: 4
  },
  {
    nome: "Cartola",
    foto: "assets/fotos/cartola.jpg",
    datas: "1908–1980",
    papel: "Sambista da Mangueira",
    areas: ["arte"],
    bio:
      "Angenor de Oliveira ajudou a fundar a Estação Primeira de Mangueira no fim " +
      "dos anos 1920 — verde e rosa desde então. Sumiu dos holofotes por décadas, " +
      "lavando carros para sobreviver, até ser redescoberto e gravar, já idoso, " +
      "discos que definiram o samba para sempre.",
    citacao: null,
    legado:
      "O Mundo é um Moinho, Alvorada e As Rosas Não Falam estão entre as canções " +
      "mais belas já escritas em português; o samba carioca não existe sem ele.",
    paleta: 0
  },
  {
    nome: "Ruth de Souza",
    foto: "assets/fotos/ruth-de-souza.jpg",
    datas: "1921–2019",
    papel: "Atriz pioneira",
    areas: ["arte"],
    bio:
      "Integrou o Teatro Experimental do Negro no fim dos anos 1940, atuando em " +
      "montagens como O Imperador Jones. Construiu carreira nos palcos, no cinema " +
      "e na televisão, tornando-se uma das primeiras grandes damas negras das " +
      "telas brasileiras — em papéis que, aos poucos, ela própria fez existir.",
    citacao: null,
    legado:
      "Atuou por mais de sete décadas, abrindo o caminho que negava a ela e que " +
      "suas colegas e sucessoras puderam trilhar.",
    paleta: 1
  },
  {
    nome: "Enedina Alves Marques",
    foto: "assets/fotos/enedina-alves-marques.jpg",
    datas: "1913–1981",
    papel: "Primeira engenheira negra do Brasil",
    areas: ["ciencia"],
    bio:
      "Filha de uma doméstica em Curitiba, foi criada pela família para a qual a " +
      "mãe trabalhava. Em 1945, formou-se em Engenharia Civil pela Universidade do " +
      "Paraná — a primeira mulher negra a conquistar um diploma de engenharia no " +
      "Brasil. Depois, ainda trabalhou nas obras da usina hidrelétrica " +
      "Capivari-Cachoeira, no Paraná.",
    citacao: null,
    legado:
      "É lembrada como um marco das engenharias: a prova, em vida, de que as " +
      "exatas também têm uma história negra — e feminina — para contar.",
    paleta: 2
  },
  {
    nome: "Abdias do Nascimento",
    foto: "assets/fotos/abdias-do-nascimento.jpg",
    datas: "1914–2008",
    papel: "Dramaturgo, artista e quilombista",
    areas: ["politica", "arte"],
    bio:
      "Ator, poeta, artista visual e político, fundou o Teatro Experimental do " +
      "Negro (1944), que colocou atores negros nos palcos e o racismo em debate. " +
      "Exilado durante a ditadura, voltou para cumprir mandatos de deputado federal " +
      "e senador, sempre batendo na mesma tecla: cultura, território e poder negro — " +
      "o 'quilombismo' que teorizou a vida inteira.",
    citacao: null,
    legado:
      "Fundou o Ipeafro para guardar e difundir sua obra, e deixou o quilombismo " +
      "como herança política: comunidade, autonomia e ancestralidade.",
    paleta: 3
  },
  {
    nome: "Lélia Gonzalez",
    foto: "assets/fotos/lelia-gonzalez.jpg",
    datas: "1934–1994",
    papel: "Intelectual, feminista e educadora",
    areas: ["politica", "literatura"],
    bio:
      "Mineira de Belo Horizonte, professora e uma das vozes mais originais das " +
      "ciências sociais brasileiras. Participou da articulação que criou o MNU, " +
      "fundou com outras intelectuais o Coletivo de Mulheres Negras Nzinga e cunhou " +
      "o conceito de 'amefricanidade' — Amazônia, África e América latinizada numa " +
      "só palavra.",
    citacao: {
      texto: "A gente não nasce negro, a gente se torna negro. É uma conquista dura, cruel e que se desenvolve pela vida da gente afora.",
      nota: "Intelectual e ativista (1934–1994)"
    },
    legado:
      "Fez interseccionalidade antes da palavra virar moda: uniu raça, gênero e " +
      "classe — e tornou-se a autora mais citada do feminismo negro brasileiro.",
    paleta: 4
  },
  {
    nome: "Milton Santos",
    foto: "assets/fotos/milton-santos.jpg",
    datas: "1926–2001",
    papel: "Geógrafo do mundo possível",
    areas: ["ciencia"],
    bio:
      "Baiano do interior, doutorou-se na França e tornou-se um dos maiores " +
      "geógrafos do mundo. Exilado pela ditadura, lecionou na Europa e nos Estados " +
      "Unidos antes de voltar para inaugurar, na USP, uma geografia crítica: o " +
      "espaço não é palco das histórias — é produto e instrumento de poder.",
    citacao: {
      texto: "O mundo é formado não apenas pelo que já existe, mas pelo que pode efetivamente existir.",
      nota: "Pensador do espaço e da globalização"
    },
    legado:
      "Por uma Outra Globalização tornou-se leitura obrigatória; coroado como um " +
      "dos maiores intelectuais de seu tempo, deixou uma obra inteira do lado de " +
      "quem sonha outro mundo.",
    paleta: 0
  },
  {
    nome: "Conceição Evaristo",
    foto: "assets/fotos/conceicao-evaristo.jpg",
    datas: "1946–",
    papel: "Escritora da escrevivência",
    areas: ["literatura"],
    bio:
      "Nascida na favela do Pindura Saia, em Belo Horizonte, foi empregada " +
      "doméstica, professora da rede pública e doutora em Literatura Comparada. " +
      "Publica desde 1990 nos Cadernos Negros e inventou a palavra que define sua " +
      "obra: 'escrevivência' — escrever a existência negra e feminina como " +
      "resistência.",
    citacao: {
      texto: "O importante não é ser o primeiro ou primeira, o importante é abrir caminhos.",
      nota: "Escritora, em entrevista"
    },
    legado:
      "Prêmios Jabuti e Juca Pato; em 2024, tornou-se a primeira mulher negra a " +
      "integrar a Academia Mineira de Letras. Ponciá Vicêncio e Olhos d'água são " +
      "leitura obrigatória em escolas do país.",
    paleta: 1
  },
  {
    nome: "Marielle Franco",
    foto: "assets/fotos/marielle-franco.jpg",
    datas: "1979–2018",
    papel: "Socióloga e vereadora do Rio",
    areas: ["politica"],
    bio:
      "Criada na Maré, tornou-se socióloga, ativista dos direitos humanos e " +
      "vereadora do Rio de Janeiro, eleita em 2016 com mais de 50 mil votos. Em 14 " +
      "de março de 2018, foi assassinada junto com o motorista Anderson Gomes — um " +
      "crime político que abalou o país e o mundo. Seu nome virou grafite, grito " +
      "e agenda pública.",
    citacao: {
      texto: "Não serei interrompida.",
      nota: "Último discurso na Câmara Municipal do Rio (2018)"
    },
    legado:
      "O caso Marielle tornou-se símbolo da luta contra o genocídio da juventude " +
      "negra — e 'Marielle presente' segue sendo ordem de serviço para o futuro.",
    paleta: 2
  },
  {
    nome: "Emicida",
    foto: "assets/fotos/emicida.jpg",
    datas: "1975–",
    papel: "MC, poeta e editor",
    areas: ["arte"],
    bio:
      "Leandro Roque de Oliveira começou vendendo CDs de mão em mão nas ruas de " +
      "São Paulo e tornou-se um dos maiores MCs do país, à frente do Laboratório " +
      "Fantasma — selo, estúdio e editora da periferia que virou instituição " +
      "cultural.",
    citacao: null,
    legado:
      "Do underground ao mainstream sem pedir licença: levou a fala antirracista " +
      "ao topo das paradas, ao Grammy Latino e às livrarias, abrindo a década " +
      "afrofuturista do rap brasileiro.",
    paleta: 3
  },
  {
    nome: "Sueli Carneiro",
    foto: "assets/fotos/sueli-carneiro.jpg",
    datas: "1950–",
    papel: "Filósofa e fundadora do Geledés",
    areas: ["politica"],
    bio:
      "Paulistana, doutora em filosofia, dedicou a vida a nomear o que o Brasil se " +
      "recusava a ver: o racismo que atinge especificamente as mulheres negras. Em " +
      "1988, fundou o Geledés — Instituto da Mulher Negra, pioneiro no país em " +
      "assessoria jurídica, saúde e comunicação para mulheres negras.",
    citacao: null,
    legado:
      "Suas análises sobre a dupla discriminação alimentam leis, políticas " +
      "públicas e gerações de pesquisadoras do feminismo negro.",
    paleta: 4
  }
];

/* ------------------------------------------------------------------
   3 · CITACOES — Mural de vozes (carrossel)
   Campos: texto, autor, contexto (função/origem da frase)
   ------------------------------------------------------------------ */
const CITACOES = [
  {
    texto: "A gente não nasce negro, a gente se torna negro. É uma conquista dura, cruel e que se desenvolve pela vida da gente afora.",
    autor: "Lélia Gonzalez",
    contexto: "Intelectual e ativista (1934–1994)"
  },
  {
    texto: "Quem inventou a fome são os que comem.",
    autor: "Carolina Maria de Jesus",
    contexto: "Em 'Quarto de Despejo' (1960)"
  },
  {
    texto: "O escravo que mata o senhor, seja em que circunstâncias for, age em legítima defesa.",
    autor: "Luís Gama",
    contexto: "Frase atribuída ao abolicionista (1830–1882)"
  },
  {
    texto: "Não serei interrompida.",
    autor: "Marielle Franco",
    contexto: "Último discurso na Câmara Municipal do Rio (2018)"
  },
  {
    texto: "Escrever é uma maneira de sangrar.",
    autor: "Conceição Evaristo",
    contexto: "Escritora mineira, referência da escrevivência"
  },
  {
    texto: "O mundo é formado não apenas pelo que já existe, mas pelo que pode efetivamente existir.",
    autor: "Milton Santos",
    contexto: "Geógrafo (1926–2001)"
  },
  {
    texto: "Vim do planeta Fome e continuo no planeta Fome. É um país desigual, é uma coisa horrível, a gente vive nisso.",
    autor: "Elza Soares",
    contexto: "Em entrevista ao G1 (2020)"
  },
  {
    texto: "A injustiça, em qualquer lugar, é uma ameaça à justiça em todos os lugares.",
    autor: "Martin Luther King Jr.",
    contexto: "Carta da Prisão de Birmingham (1963)"
  },
  {
    texto: "Ninguém nasce odiando outra pessoa por causa da cor de sua pele, de sua origem ou de sua religião.",
    autor: "Nelson Mandela",
    contexto: "Em 'O Caminho para a Liberdade'"
  },
  {
    texto: "A liberdade é uma luta constante.",
    autor: "Angela Davis",
    contexto: "Título de sua coletânea (2016), ecoando cantiga do movimento"
  }
];

/* ------------------------------------------------------------------
   4 · QUIZ — Perguntas do quiz cultural
   Campos:
     pergunta     → enunciado
     alternativas → 4 opções (strings)
     correta      → índice (0–3) da alternativa certa
     curiosidade  → explicação exibida no feedback (acerto ou erro)
   ------------------------------------------------------------------ */
const QUIZ = [
  {
    pergunta: "Em que ano a Lei Áurea aboliu formalmente a escravidão no Brasil?",
    alternativas: ["1871", "1888", "1889", "1850"],
    correta: 1,
    curiosidade:
      "Assinada em 13 de maio de 1888, a Lei Áurea fez do Brasil o último país " +
      "das Américas a abolir a escravidão — sem reparação nem terra para os libertos."
  },
  {
    pergunta: "Quem liderou o Quilombo dos Palmares em sua fase final, tornando-se o grande símbolo da resistência negra?",
    alternativas: ["Ganga Zumba", "Chico Rei", "Zumbi dos Palmares", "Henrique Dias"],
    correta: 2,
    curiosidade:
      "Zumbi morreu em 20 de novembro de 1695 — por isso a data é, hoje, o Dia " +
      "Nacional de Zumbi e da Consciência Negra."
  },
  {
    pergunta: "Qual lei federal tornou obrigatório o ensino de história e cultura afro-brasileira e africana nas escolas?",
    alternativas: [
      "Lei Afonso Arinos (1951)",
      "Lei 10.639 (2003)",
      "Lei Áurea (1888)",
      "Constituição de 1988"
    ],
    correta: 1,
    curiosidade:
      "A Lei 10.639/2003 nasceu de décadas de luta do movimento negro por uma " +
      "educação antirracista — a história que faltava nos livros didáticos."
  },
  {
    pergunta: "Qual movimento, lançado em 1978 nas escadarias do Teatro Municipal de São Paulo, unificou as organizações negras?",
    alternativas: [
      "Frente Negra Brasileira",
      "Teatro Experimental do Negro",
      "Movimento Negro Unificado (MNU)",
      "A Voz da Raça"
    ],
    correta: 2,
    curiosidade:
      "'A Voz da Raça' era o jornal da Frente Negra Brasileira (anos 1930); o MNU " +
      "nasceu em 1978, na esteira da morte do operário Robson Silveira."
  },
  {
    pergunta: "Quem escreveu 'Quarto de Despejo' (1960), diário de uma favela de São Paulo que virou best-seller mundial?",
    alternativas: [
      "Conceição Evaristo",
      "Lélia Gonzalez",
      "Carolina Maria de Jesus",
      "Maria Firmina dos Reis"
    ],
    correta: 2,
    curiosidade:
      "O diário de Carolina Maria de Jesus foi traduzido para mais de dez idiomas — " +
      "e permanece como um dos retratos mais fortes da desigualdade brasileira."
  }
];

/* Mensagens finais do quiz, por faixa de acertos (0–5).
   São consumidas pelo js/app.js na tela de resultado. */
const QUIZ_RESULTADOS = {
  5: {
    titulo: "Griot da Memória",
    mensagem:
      "Placar perfeito! Você não só conhece essa história — você pode contá-la. " +
      "Que tal assumir o posto de griot e espalhar essas memórias por aí?"
  },
  4: {
    titulo: "Herdeiro(a) da Luta",
    mensagem:
      "Quase tudo! Sua memória está afiada — e o que faltou está na linha do " +
      "tempo, esperando por você."
  },
  3: {
    titulo: "Semente em movimento",
    mensagem:
      "A raiz está fincada e o caminho, aberto. Revise os marcos históricos " +
      "e volte para colher tudo."
  },
  0: {
    titulo: "A jornada começa agora",
    mensagem:
      "Todo griot começou aprendendo. Role até a linha do tempo, conheça os " +
      "marcos e tente de novo — a história agradece."
  }
};

const plantas = [
  {
    nome: "Andiroba",
    nomeCientifico: "Carapa guianensis",
    regiao: "amazonia",
    imagem: "",
    emoji: "🌰",
    parteUsada: "Sementes, óleo das sementes, folhas e casca.",
    ajuda: "Usada tradicionalmente para cuidados com a pele, dores locais, inflamações, contusões e como repelente natural.",
    preparo: "Óleo extraído das sementes. Folhas e cascas aparecem em registros tradicionais como infusão ou decocção, mas precisam de revisão antes de uso.",
    cuidados: "Não ingerir sem orientação profissional. Evitar em grávidas, crianças pequenas, feridas graves ou pessoas com alergia.",
    fonte: "Ministério da Saúde/RENISUS; Embrapa; Flora e Funga do Brasil.",
    status: "Confiável, mas revisar antes da versão final.",
    curiosidade: "A andiroba é uma das plantas amazônicas mais conhecidas pelo uso tradicional do óleo."
  },
  {
    nome: "Copaíba",
    nomeCientifico: "Copaifera spp.",
    regiao: "amazonia",
    imagem: "",
    emoji: "🪵",
    parteUsada: "Óleo-resina extraído do tronco.",
    ajuda: "Usada tradicionalmente para cuidados com inflamações, pele, dores e cicatrização.",
    preparo: "Uso tradicional do óleo-resina, geralmente externo. Ingestão só deve aparecer com alerta forte e revisão.",
    cuidados: "Não ingerir sem orientação profissional. Pode causar irritação ou reação alérgica.",
    fonte: "Embrapa; Ministério da Saúde/RENISUS; Flora e Funga do Brasil.",
    status: "Confiável, mas revisar a espécie exata.",
    curiosidade: "A copaíba é conhecida pelo óleo-resina retirado do tronco da árvore."
  },
  {
    nome: "Sacaca",
    nomeCientifico: "Croton cajucara",
    regiao: "amazonia",
    imagem: "",
    emoji: "🍃",
    parteUsada: "Casca do caule e folhas.",
    ajuda: "Usada tradicionalmente para problemas digestivos, diarreia, febre e distúrbios do fígado.",
    preparo: "Infusão ou decocção das folhas/casca aparece em registros tradicionais, mas não colocar dose sem revisão.",
    cuidados: "Atenção alta: há relatos de toxicidade no fígado. Não usar sem orientação profissional.",
    fonte: "Ministério da Saúde/Monografia RENISUS; Flora e Funga do Brasil.",
    status: "Confiável, mas com alerta forte de segurança.",
    curiosidade: "É uma planta muito citada em usos tradicionais, mas exige cuidado por possíveis riscos ao fígado."
  },
  {
    nome: "Crajiru / Pariri",
    nomeCientifico: "Fridericia chica",
    regiao: "amazonia",
    imagem: "",
    emoji: "🌺",
    parteUsada: "Folhas.",
    ajuda: "Usada tradicionalmente para inflamações, anemia, cicatrização e cuidados com a pele.",
    preparo: "Chá ou infusão das folhas aparece em usos populares.",
    cuidados: "Não usar como substituto de tratamento médico para anemia ou infecções.",
    fonte: "Ministério da Saúde/RENISUS; Flora e Funga do Brasil.",
    status: "Confiável, mas revisar detalhes de preparo.",
    curiosidade: "As folhas do crajiru podem liberar coloração avermelhada, muito marcante."
  },
  {
    nome: "Unha-de-gato",
    nomeCientifico: "Uncaria tomentosa",
    regiao: "amazonia",
    imagem: "",
    emoji: "🌿",
    parteUsada: "Casca e raiz.",
    ajuda: "Usada tradicionalmente para inflamações, dores articulares e fortalecimento do organismo.",
    preparo: "Decocção da casca aparece em usos tradicionais, mas precisa revisão antes de virar receita.",
    cuidados: "Evitar em gestantes, lactantes, crianças pequenas, transplantados ou pessoas usando imunossupressores.",
    fonte: "Ministério da Saúde/RENISUS; Flora e Funga do Brasil.",
    status: "Confiável, mas precisa alerta de interação medicamentosa.",
    curiosidade: "Recebe esse nome por causa dos espinhos curvos que lembram unhas de gato."
  },
  {
    nome: "Guaraná",
    nomeCientifico: "Paullinia cupana",
    regiao: "amazonia",
    imagem: "",
    emoji: "🔴",
    parteUsada: "Sementes.",
    ajuda: "Usado tradicionalmente como estimulante, para energia, cansaço e preparo de bebidas.",
    preparo: "Sementes processadas em pó ou bastão para bebida.",
    cuidados: "Contém cafeína. Evitar excesso, principalmente em crianças, gestantes, pessoas ansiosas, hipertensas ou com problemas cardíacos.",
    fonte: "Embrapa.",
    status: "Confiável.",
    curiosidade: "O guaraná é uma planta muito ligada à cultura dos povos indígenas da Amazônia."
  },
  {
    nome: "Açaí",
    nomeCientifico: "Euterpe oleracea",
    regiao: "amazonia",
    imagem: "",
    emoji: "🫐",
    parteUsada: "Frutos, palmito, raízes e outras partes em usos tradicionais.",
    ajuda: "Usado principalmente como alimento, mas aparece em registros tradicionais como vermífugo e antidiarreico.",
    preparo: "Polpa dos frutos para alimentação. Outros usos tradicionais precisam revisão antes de entrar como receita.",
    cuidados: "Cuidado com higiene no preparo da polpa. Não usar como tratamento de diarreia ou vermes sem orientação médica.",
    fonte: "Embrapa.",
    status: "Confiável, mas classificar também como planta alimentícia.",
    curiosidade: "O açaí é uma das plantas amazônicas mais famosas no Brasil e no mundo."
  },
  {
    nome: "Jambu",
    nomeCientifico: "Acmella oleracea",
    regiao: "amazonia",
    imagem: "",
    emoji: "🌼",
    parteUsada: "Folhas, flores e ramos.",
    ajuda: "Usado tradicionalmente na alimentação amazônica e associado à sensação de dormência na boca.",
    preparo: "Usado em alimentos típicos, infusões e preparos culinários. Para uso medicinal, precisa revisão.",
    cuidados: "Evitar excesso. Pessoas com alergia ou sensibilidade devem ter cuidado.",
    fonte: "Embrapa; fontes acadêmicas sobre jambu.",
    status: "Precisa revisar origem exata antes da versão final.",
    curiosidade: "O jambu causa uma sensação de formigamento na boca, muito famosa em pratos amazônicos."
  },
  {
    nome: "Cumaru",
    nomeCientifico: "Dipteryx odorata",
    regiao: "amazonia",
    imagem: "",
    emoji: "🌰",
    parteUsada: "Sementes, fruto, casca do fruto e óleo das sementes.",
    ajuda: "Usado tradicionalmente para problemas respiratórios, dor de ouvido, cólicas e como tônico.",
    preparo: "Sementes maceradas em água e óleo das sementes aparecem em registros tradicionais. Não colocar dose sem revisão.",
    cuidados: "Cuidado alto com ingestão. A cumarina pode ser tóxica em excesso.",
    fonte: "Embrapa / Plantas para o Futuro — Região Norte; Flora e Funga do Brasil.",
    status: "Confiável, mas com alerta forte de segurança.",
    curiosidade: "O cumaru tem aroma forte e também é conhecido em usos alimentícios e aromáticos."
  },
  {
    nome: "Marupari",
    nomeCientifico: "Eleutherine plicata",
    regiao: "amazonia",
    imagem: "",
    emoji: "🧅",
    parteUsada: "Bulbo.",
    ajuda: "Usado tradicionalmente para problemas digestivos, intestinais e inflamatórios.",
    preparo: "Chá ou infusão aparece em registros, mas precisa revisão antes de virar receita.",
    cuidados: "Evitar uso sem orientação, principalmente por gestantes, crianças e pessoas com doenças crônicas.",
    fonte: "Ministério da Saúde/RENISUS; Flora e Funga do Brasil.",
    status: "Precisa revisar nome científico e preparo antes da versão final.",
    curiosidade: "É uma planta de bulbo, o que a diferencia visualmente de muitas outras plantas medicinais."
  }
];

const receitas = [
  {
    titulo: "Infusão de folhas",
    tipo: "infusao",
    plantasRelacionadas: ["Crajiru / Pariri", "Jambu"],
    descricao: "Preparo tradicional em que folhas são colocadas em água quente por alguns minutos.",
    indicadoPara: ["uso educativo", "cuidados leves", "tradição popular"],
    aviso: "Não colocar dose sem revisão. Não usar como substituto de atendimento médico."
  },
  {
    titulo: "Decocção de cascas",
    tipo: "decoccao",
    plantasRelacionadas: ["Sacaca", "Unha-de-gato"],
    descricao: "Preparo em que cascas ou partes mais duras da planta são fervidas em água.",
    indicadoPara: ["uso tradicional", "consulta ao catálogo"],
    aviso: "Exige cuidado. Algumas cascas podem ter substâncias fortes ou tóxicas."
  },
  {
    titulo: "Óleo tradicional para uso externo",
    tipo: "oleo",
    plantasRelacionadas: ["Andiroba", "Copaíba"],
    descricao: "Uso tradicional de óleos vegetais amazônicos em cuidados externos com a pele.",
    indicadoPara: ["uso externo", "pele", "massagem local"],
    aviso: "Não ingerir óleos sem orientação profissional. Testar alergia com cuidado."
  },
  {
    titulo: "Bebida energética tradicional",
    tipo: "bebida",
    plantasRelacionadas: ["Guaraná"],
    descricao: "Preparo tradicional com sementes processadas do guaraná para bebida estimulante.",
    indicadoPara: ["energia", "cansaço"],
    aviso: "Contém cafeína. Evitar em excesso, crianças, gestantes, ansiosos, hipertensos ou pessoas com problemas cardíacos."
  },
  {
    titulo: "Alimento funcional amazônico",
    tipo: "alimento",
    plantasRelacionadas: ["Açaí"],
    descricao: "Uso da polpa do fruto como alimento amazônico nutritivo e culturalmente importante.",
    indicadoPara: ["alimentação", "cultura amazônica"],
    aviso: "Cuidar da higiene no preparo. Não usar como tratamento para vermes ou diarreia."
  },
  {
    titulo: "Preparo aromático de sementes",
    tipo: "aromatico",
    plantasRelacionadas: ["Cumaru"],
    descricao: "Uso tradicional e aromático das sementes, conhecidas pelo cheiro marcante.",
    indicadoPara: ["aroma", "uso cultural"],
    aviso: "Cuidado alto com ingestão. A cumarina pode ser tóxica em excesso."
  },
  {
    titulo: "Chá tradicional de bulbo",
    tipo: "cha",
    plantasRelacionadas: ["Marupari"],
    descricao: "Preparo popular citado com o bulbo da planta, geralmente em forma de chá ou infusão.",
    indicadoPara: ["uso tradicional", "digestão"],
    aviso: "Precisa revisão antes de virar receita. Evitar em gestantes, crianças e pessoas com doenças crônicas."
  },
  {
    titulo: "Lambedor tradicional",
    tipo: "lambedor",
    plantasRelacionadas: ["Jatobá"],
    descricao: "Preparo popular usado em algumas regiões com plantas associadas a cuidados respiratórios.",
    indicadoPara: ["tosse", "garganta", "uso tradicional"],
    aviso: "Não colocar dose sem fonte confiável. Não usar em falta de ar, febre alta ou sintomas graves."
  },
  {
    titulo: "Banho ou lavagem tradicional",
    tipo: "uso externo",
    plantasRelacionadas: ["Crajiru / Pariri", "Andiroba"],
    descricao: "Uso externo tradicional em banhos ou lavagens, citado em cuidados populares com a pele.",
    indicadoPara: ["pele", "uso externo"],
    aviso: "Não aplicar em feridas graves, queimaduras ou infecções sem orientação profissional."
  },
  {
    titulo: "Consulta segura do catálogo",
    tipo: "seguranca",
    plantasRelacionadas: ["Todas"],
    descricao: "Receita especial do sistema: antes de qualquer preparo, consultar riscos, parte usada e fonte da planta.",
    indicadoPara: ["segurança", "educação", "prevenção"],
    aviso: "Se houver dúvida, gravidez, criança pequena, alergia, doença crônica ou uso de remédio contínuo, procurar profissional de saúde."
  }
];

const curiosidades = [
  {
    titulo: "Conhecimento tradicional",
    texto: "Muitas informações sobre plantas medicinais vêm de comunidades, famílias, povos indígenas e populações tradicionais."
  },
  {
    titulo: "Nem toda planta usada na Amazônia é amazônica",
    texto: "Algumas plantas são muito usadas na região, mas podem ter origem em outros continentes. Por isso o catálogo separa Amazônia e Brasil."
  },
  {
    titulo: "Nome popular pode confundir",
    texto: "A mesma planta pode ter vários nomes populares, e plantas diferentes podem receber o mesmo nome. Por isso o nome científico é importante."
  }
];
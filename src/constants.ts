export interface MenuItem {
  name: string;
  description?: string;
  price: string;
  category?: string;
  details?: string;
}

export const MENU_DATA: { [key: string]: MenuItem[] } = {
  'Café da Manhã': [
    { name: 'CAFÉ', price: '2' },
    { name: 'CAFÉ COM LEITE', price: '4' },
    { name: 'LEITE PURO', price: '3' },
    { name: 'CHOCOLATE QUENTE', price: '7' },
    { name: 'SUCO DA FRUTA COPO', price: '7', details: 'JARRA R$24' },
    { name: 'VITAMINA', price: '8', details: 'ADC FRUTA R$4' },
    { name: 'PÃO NA CHAPA', price: '5' },
    { name: 'MISTO QUENTE', price: '9' },
    { name: 'QUEIJO QUENTE', price: '9' },
    { name: 'PÃO C/ OVO', price: '9' },
    { name: 'BOLO FATIA', price: '5' },
    { 
      name: 'BUFFET DECOLONIAL (PARA DOIS)', 
      price: '38', 
      description: 'Pão com queijo e Presunto ou pão com ovo, Frutas, granola, Iogurte, Bolo, Manteiga, Pão de queijo, Suco da fruta e Café.'
    },
    { 
      name: 'BUFFET DECOLONIAL INDIVIDUAL', 
      price: '22', 
      description: 'Pão com queijo e presunto ou Pão com ovo, Bolo, Pão de queijo, Frutas, Suco e Café.'
    },
  ],
  'Petiscos': [
    { name: 'CESTA DE BATATA CHIPS', description: 'Batatas chips crocantes e temperadas, acompanhadas de ketchup de goiabada.', price: '22' },
    { name: 'BOLINHO DE BACALHAU', description: 'Deliciosos bolinhos de bacalhau servidos com azeite. (8 uni/300g)', price: '24' },
    { name: 'CALDOS', description: 'Feijão, Canjiquinha, Abóbora com gorgonzola, entre outros.', price: '15' },
    { name: 'BOLINHO DE FEIJOADA', description: 'Recheado com bacon, couve e alho. Acompanhado de geleia de pimenta. (6 uni/300g)', price: '35', details: '3 uni: R$18' },
    { name: 'BOLINHO DE FEIJOADA (VEG)', description: 'Recheado com couve e alho. Acompanhado de geleia de pimenta. (6 uni/300g)', price: '35', details: '3 uni: R$18' },
    { name: 'BOLINHO DE AIPIM C/ QUEIJO', description: 'Massa de aipim recheado com mussarela. (6 uni/300g)', price: '35', details: '3 uni: R$18' },
    { name: 'BOLINHO DE AIPIM C/ CARNE SECA', description: 'Massa de aipim recheado com carne seca. (6 uni/300g)', price: '35', details: '3 uni: R$18' },
    { name: 'CROQUETE DE ABÓBORA C/ CARNE SECA', description: 'Massa de abóbora, recheados com carne seca. (6 uni/300g)', price: '35', details: '3 uni: R$18' },
  ],
  'Hamburguer Artesanal': [
    { name: 'COGUMELO BURGUER', description: '150g de shitake servido com alface, tomate, queijo, molho da casa e batata chips.', price: '38' },
    { name: 'VULCÃO ERUPÇADO', description: '150g de carne servido com cebola, queijo cheddar, tiras de bacon e batata chips.', price: '32' },
  ],
  'Tira gosto': [
    { name: 'AIPIM FRITO OU NA MANTEIGA', description: 'Aipins macios, colhidos na Serra do Vulcão', price: '16' },
    { name: 'AIPIM FRITO C/ CARNE SECA', price: '32' },
    { name: 'LINGUIÇA REGIONAL ACEBOLADA', description: 'Linguiça suína artesanal acebolada, com tiras de pão francês', price: '22' },
    { name: 'CHURRASQUINHO PETISCO', description: 'Contra Filé, Linguiça regional, Carré e isca de Frango. Vinagrete e farofa.', price: '38' },
    { name: 'TORRESMO NO COPO', description: 'Torresminho da casa, servido no copo americano.', price: '22' },
  ],
  'Almoço (Prato Executivo)': [
    { name: 'LINGUIÇA REGIONAL', description: 'Arroz, Feijão, Salada e Farofa.', price: '29' },
    { name: 'CONTRA FILÉ', description: 'Na manteiga com alecrim, Arroz, Feijão, Salada e Farofa.', price: '42' },
    { name: 'FILÉ DE FRANGO OU CARRÉ', description: 'Grelhado/Empanado ou Carré apimentado, Arroz, Feijão, Salada e Farofa.', price: '32' },
    { name: 'COGUMELOS SALTEADOS', description: 'Shitake e cenoura na manteiga e shoyu, Arroz, Feijão, Salada e Farofa.', price: '38' },
    { name: 'OMELETE', description: 'C/ Legumes na Manteiga, Arroz, Feijão, Salada e Farofa.', price: '29' },
  ],
  'Pratos Elaborados': [
    { name: 'FEIJOADA', description: 'Feijoada completa com Arroz, Couve e Farofa.', price: '35' },
    { name: 'VACA ATOLADA', description: 'Ragu de costela bovina com Aipim cozido, Arroz e Farofa.', price: '35' },
    { name: 'RAGU DE CARNE SECA COM ANGU', description: 'Arroz e Farofa.', price: '35' },
  ],
  'Bebidas': [
    { name: 'GIN ERUPÇADO', price: '20' },
    { name: 'CAIP VULCÃO', description: 'Limão galego, pimenta rosa e gelo', price: '17' },
    { name: 'XEQUE MATE', description: 'Rum, Mate, suco de limão e gelo', price: '18' },
    { name: 'JORGE AMADO', description: 'Cachaça cravo e canela, maracujá, limão e gelo', price: '24' },
    { name: 'HEINEKEN (LATÃO)', price: '10' },
    { name: 'BRAHMA/IMPÉRIO (LATÃO)', price: '8' },
    { name: 'SUCOS (COPO)', price: '7', details: 'JARRA R$24' },
    { name: 'MATE DA CASA', price: '7' },
    { name: 'REFRIGERANTE', price: '7' },
    { name: 'ÁGUA 510ml', price: '3' },
  ]
};

// Cardápio Fictício de Demonstração — Restaurante Fictício (MenuView)
// Total planejado: 10 pratos (5 com modelos 3D/AR + 5 somente texto)

window.VERBENA_MENU = {
  restaurant: {
    name: 'Restaurante Fictício',
    tagline: 'Cozinha Contemporânea & Autoral • Cardápio Interativo em AR',
    city: 'Cardápio Exemplo MenuView'
  },
  categories: [
    {
      id: 'entradas',
      title: 'Entradas',
      items: [
        {
          name: 'Atum Bluefin Selado com Ponzu de Laranjas Assadas e Crispy de Batata-Doce Roxa',
          price: 'R$ 94,00',
          desc: 'Lombo de atum Bluefin rapidamente selado em crosta fina e fatiado ao ponto cru rubi, servido sobre ponzu artesanal de laranjas assadas, gergelim tostado, cebolinha fresca, pimenta jalapeño e ninho crocante de batata-doce roxa.',
          glb: '/demo/models/atum-bluefin.glb',
          usdz: '/demo/models/atum-bluefin.usdz',
          exposure: 0.95,
          shadowIntensity: 0.75
        },
        {
          name: 'Burrata Artesanal ao Pesto de Manjericão',
          price: 'R$ 64,00',
          desc: 'Burrata cremosa de búfala servida sobre tomates confitados, pesto genovês fresco, nozes tostadas e focaccia da casa.'
        },
        {
          name: 'Carpaccio de Filé Mignon com Parmesão e Alcaparras',
          price: 'R$ 58,00',
          desc: 'Lâminas finas de filé mignon temperadas com emulsão de mostarda Dijon, azeite trufado, rúcula selvagem e lascas de Grana Padano.'
        }
      ]
    },
    {
      id: 'principais',
      title: 'Pratos Principais',
      items: [
        {
          name: 'Magret de Pato à Laranja e Especiarias',
          price: 'R$ 124,00',
          desc: 'Peito de pato selado com pele crocante quadriculada ao ponto rosado, servido em frigideira de ferro sobre redução brilhante de laranja, canela em rama, anis-estrelado e gomos cítricos.',
          glb: '/demo/models/magret-de-pato.glb',
          usdz: '/demo/models/magret-de-pato.usdz',
          exposure: 1.00,
          shadowIntensity: 0.55
        },
        {
          name: 'Arroz de Carreteiro com Pinhão, Milho e Maionese de Butiá',
          price: 'R$ 86,00',
          desc: 'Arroz de carreteiro cremoso preparado com carne braseada lentamente e pinhão da serra, finalizado com costelinhas de milho verde tostado na brasa, gotas de maionese artesanal de butiá e salsinha fresca.',
          glb: '/demo/models/arroz-de-carreteiro.glb',
          usdz: '/demo/models/arroz-de-carreteiro.usdz',
          exposure: 0.95,
          shadowIntensity: 0.85
        },
        {
          name: 'Spaghetti com Lula, Polvo e Camarão ao Molho de Espumante',
          price: 'R$ 132,00',
          desc: 'Spaghetti artesanal envolvido em molho velouté de espumante e azeite extravirgem, coroado com tentáculo de polvo grelhado, camarão rosa salteado, anel de lula tenra, tomates-cereja confitados e folhas de azedinha roxa.',
          glb: '/demo/models/spaghetti-frutos-do-mar.glb',
          usdz: '/demo/models/spaghetti-frutos-do-mar.usdz',
          exposure: 0.95,
          shadowIntensity: 0.70
        },
        {
          name: 'Risoto de Cogumelos Selvagens e Azeite Trufado',
          price: 'R$ 89,00',
          desc: 'Arroz arbóreo cremoso preparado com caldo artesanal de funghi porcini, mix de cogumelos salteados na manteiga de ervas e finalização com azeite de trufas brancas.'
        },
        {
          name: 'Tornedor de Filé Mignon ao Molho Poivre Vert',
          price: 'R$ 118,00',
          desc: 'Corte alto de filé mignon grelhado na manteiga clarificada, acompanhado de molho cremoso de pimenta verde, mil-folhas de batata e aspargos tostados.'
        }
      ]
    },
    {
      id: 'sobremesas',
      title: 'Sobremesas',
      items: [
        {
          name: 'Crème Brûlée de Baunilha de Madagascar',
          price: 'R$ 42,00',
          desc: 'Clássico creme francês aromatizado com favas de baunilha natural e crosta caramelizada crocante na hora.'
        }
      ]
    }
  ]
};

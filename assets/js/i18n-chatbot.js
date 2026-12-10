(function () {
    'use strict';

    const languageRows = [
        ['Inicio', 'Home', 'Início', 'Início'],
        ['Nuestra carta', 'Our menu', 'Nosso menu', 'Notre carte'],
        ['Experiencias', 'Experiences', 'Experiências', 'Expériences'],
        ['Contacto', 'Contact', 'Contato', 'Contact'],
        ['Reservar mesa', 'Book a table', 'Reservar mesa', 'Réserver une table'],
        ['Reservar una mesa', 'Book a table', 'Reservar uma mesa', 'Réserver une table'],
        ['Descubrir la carta', 'Explore the menu', 'Conheça o menu', 'Découvrir la carte'],
        ['Plaza de Armas, Cusco', 'Plaza de Armas, Cusco', 'Plaza de Armas, Cusco', 'Plaza de Armas, Cusco'],
        ['Plaza de Armas, Cusco, Perú', 'Plaza de Armas, Cusco, Peru', 'Plaza de Armas, Cusco, Peru', 'Plaza de Armas, Cusco, Pérou'],
        ['COCINA FRESCA · SABORES NATURALES', 'FRESH CUISINE · NATURAL FLAVORS', 'COZINHA FRESCA · SABORES NATURAIS', 'CUISINE FRAÎCHE · SAVEURS NATURELLES'],
        ['Un Jardín de sabores', 'A garden of flavors', 'Um jardim de sabores', 'Un jardin de saveurs'],
        ['en el corazón de Cusco.', 'in the heart of Cusco.', 'no coração de Cusco.', 'au cœur de Cusco.'],
        ['Disfruta una experiencia saludable con ingredientes frescos, propuestas vegetarianas y veganas, café de especialidad y mucho más.', 'Enjoy a wholesome experience with fresh ingredients, vegetarian and vegan options, specialty coffee and much more.', 'Desfrute de uma experiência saudável com ingredientes frescos, opções vegetarianas e veganas, café especial e muito mais.', 'Profitez d’une expérience saine avec des ingrédients frais, des options végétariennes et véganes, du café de spécialité et bien plus encore.'],
        ['FRESCO', 'FRESH', 'FRESCO', 'FRAIS'],
        ['LOCAL', 'LOCAL', 'LOCAL', 'LOCAL'],
        ['TU MOMENTO EN EL JARDÍN', 'YOUR MOMENT AT EL JARDÍN', 'SEU MOMENTO NO EL JARDÍN', 'VOTRE MOMENT CHEZ EL JARDÍN'],
        ['Reserva tu mesa', 'Book your table', 'Reserve sua mesa', 'Réservez votre table'],
        ['Fecha', 'Date', 'Data', 'Date'],
        ['Hora', 'Time', 'Horário', 'Heure'],
        ['Personas', 'Guests', 'Pessoas', 'Personnes'],
        ['1 persona', '1 guest', '1 pessoa', '1 personne'],
        ['2 personas', '2 guests', '2 pessoas', '2 personnes'],
        ['3 personas', '3 guests', '3 pessoas', '3 personnes'],
        ['4 personas', '4 guests', '4 pessoas', '4 personnes'],
        ['5 personas', '5 guests', '5 pessoas', '5 personnes'],
        ['6 personas', '6 guests', '6 pessoas', '6 personnes'],
        ['7 personas', '7 guests', '7 pessoas', '7 personnes'],
        ['8 personas', '8 guests', '8 pessoas', '8 personnes'],
        ['9 personas', '9 guests', '9 pessoas', '9 personnes'],
        ['10 personas', '10 guests', '10 pessoas', '10 personnes'],
        ['11 personas', '11 guests', '11 pessoas', '11 personnes'],
        ['12 personas', '12 guests', '12 pessoas', '12 personnes'],
        ['13 personas', '13 guests', '13 pessoas', '13 personnes'],
        ['14 personas', '14 guests', '14 pessoas', '14 personnes'],
        ['15 personas', '15 guests', '15 pessoas', '15 personnes'],
        ['16 personas', '16 guests', '16 pessoas', '16 personnes'],
        ['17 personas', '17 guests', '17 pessoas', '17 personnes'],
        ['18 personas', '18 guests', '18 pessoas', '18 personnes'],
        ['19 personas', '19 guests', '19 pessoas', '19 personnes'],
        ['20 personas', '20 guests', '20 pessoas', '20 personnes'],
        ['Consultar', 'Check availability', 'Consultar disponibilidade', 'Vérifier la disponibilité'],
        ['Naturalmente', 'Naturally', 'Naturalmente', 'Naturellement'],
        ['delicioso', 'delicious', 'delicioso', 'délicieux'],
        ['BIENVENIDO A EL JARDÍN', 'WELCOME TO EL JARDÍN', 'BEM-VINDO AO EL JARDÍN', 'BIENVENUE CHEZ EL JARDÍN'],
        ['Comer rico también puede ser', 'Eating well can also mean', 'Comer bem também pode ser', 'Bien manger, c’est aussi'],
        ['sentirse bien.', 'feeling good.', 'sentir-se bem.', 'se sentir bien.'],
        ['En el corazón de Cusco, junto a la Plaza de Armas, encontrarás un espacio para hacer una pausa y disfrutar. Nuestra propuesta combina ingredientes frescos y locales con una mirada creativa de la cocina saludable.', 'In the heart of Cusco, beside Plaza de Armas, you will find a welcoming place to slow down and enjoy. Our approach combines fresh, local ingredients with a creative take on healthy cuisine.', 'No coração de Cusco, ao lado da Plaza de Armas, você encontrará um espaço acolhedor para fazer uma pausa e aproveitar. Nossa proposta combina ingredientes frescos e locais com uma visão criativa da cozinha saudável.', 'Au cœur de Cusco, près de la Plaza de Armas, découvrez un lieu accueillant où faire une pause et profiter. Notre cuisine associe des ingrédients frais et locaux à une approche créative de la cuisine saine.'],
        ['Tenemos opciones vegetarianas y veganas, desayunos, jugos naturales y café de especialidad, en un ambiente cálido y relajado.', 'We offer vegetarian and vegan options, breakfast, fresh juices and specialty coffee in a warm, relaxed setting.', 'Oferecemos opções vegetarianas e veganas, café da manhã, sucos naturais e café especial em um ambiente acolhedor e descontraído.', 'Nous proposons des options végétariennes et véganes, des petits-déjeuners, des jus frais et du café de spécialité dans une ambiance chaleureuse et détendue.'],
        ['Conoce nuestra esencia', 'Discover our story', 'Conheça nossa essência', 'Découvrez notre univers'],
        ['DESCUBRE EL JARDÍN', 'DISCOVER EL JARDÍN', 'DESCUBRA O EL JARDÍN', 'DÉCOUVREZ EL JARDÍN'],
        ['Pequeños momentos,', 'Little moments,', 'Pequenos momentos,', 'De petits moments,'],
        ['grandes sabores.', 'great flavors.', 'grandes sabores.', 'de grandes saveurs.'],
        ['Una propuesta para cada momento del día.', 'Something to enjoy at every time of day.', 'Uma opção para cada momento do dia.', 'Une proposition pour chaque moment de la journée.'],
        ['Desayunos', 'Breakfast', 'Café da manhã', 'Petits-déjeuners'],
        ['Empieza el día con energía', 'Start your day with energy', 'Comece o dia com energia', 'Commencez la journée en pleine énergie'],
        ['Jugos naturales', 'Fresh juices', 'Sucos naturais', 'Jus frais'],
        ['Color y frescura en cada vaso', 'Color and freshness in every glass', 'Cor e frescor em cada copo', 'De la couleur et de la fraîcheur dans chaque verre'],
        ['Café de especialidad', 'Specialty coffee', 'Café especial', 'Café de spécialité'],
        ['Aromas para disfrutar sin prisa', 'Aromas to savor slowly', 'Aromas para apreciar sem pressa', 'Des arômes à savourer sans se presser'],
        ['UN CLASICO DE LA CASA', 'A HOUSE FAVORITE', 'UM CLÁSSICO DA CASA', 'UN CLASSIQUE DE LA MAISON'],
        ['01 / BEBIDAS ESPECIALES', '01 / SPECIAL DRINKS', '01 / BEBIDAS ESPECIAIS', '01 / BOISSONS SPÉCIALES'],
        ['Una pausa con aroma a', 'A break scented with', 'Uma pausa com aroma de', 'Une pause aux arômes de'],
        ['especias.', 'spices.', 'especiarias.', 'épices.'],
        ['Descubre nuestro té Chai: una mezcla de té negro con canela, cardamomo, jengibre, clavo de olor y pimienta negra. Una bebida aromática, reconfortante y llena de personalidad.', 'Discover our Chai tea: black tea blended with cinnamon, cardamom, ginger, cloves and black pepper. An aromatic, comforting drink full of character.', 'Conheça nosso chá Chai: uma mistura de chá preto com canela, cardamomo, gengibre, cravo e pimenta-do-reino. Uma bebida aromática, reconfortante e cheia de personalidade.', 'Découvrez notre thé chai : un mélange de thé noir, cannelle, cardamome, gingembre, clou de girofle et poivre noir. Une boisson parfumée, réconfortante et pleine de caractère.'],
        ['Ver bebidas especiales', 'Explore our special drinks', 'Ver bebidas especiais', 'Voir nos boissons spéciales'],
        ['Calidez en', 'Warmth in', 'Aconchego em', 'De la douceur dans'],
        ['cada sorbo', 'every sip', 'cada gole', 'chaque gorgée'],
        ['NUESTRA FILOSOFÍA', 'OUR PHILOSOPHY', 'NOSSA FILOSOFIA', 'NOTRE PHILOSOPHIE'],
        ['Lo bueno se siente', 'Goodness can be felt', 'O que é bom se sente', 'Le bien-être se ressent'],
        ['en cada detalle.', 'in every detail.', 'em cada detalhe.', 'dans chaque détail.'],
        ['Ingredientes frescos', 'Fresh ingredients', 'Ingredientes frescos', 'Ingrédients frais'],
        ['Elegimos ingredientes frescos y locales para dar vida a cada preparación.', 'We choose fresh, local ingredients to bring every dish to life.', 'Escolhemos ingredientes frescos e locais para dar vida a cada preparo.', 'Nous choisissons des ingrédients frais et locaux pour donner vie à chaque préparation.'],
        ['Opciones para todos', 'Options for everyone', 'Opções para todos', 'Des options pour tous'],
        ['Una variedad de alternativas vegetarianas y veganas para disfrutar a tu manera.', 'A variety of vegetarian and vegan choices to enjoy your way.', 'Uma variedade de opções vegetarianas e veganas para você aproveitar do seu jeito.', 'Un choix varié d’options végétariennes et véganes à savourer à votre façon.'],
        ['Café y buenos momentos', 'Coffee and good moments', 'Café e bons momentos', 'Café et beaux moments'],
        ['Un lugar acogedor para desayunar, conversar o disfrutar tu bebida favorita.', 'A welcoming place for breakfast, conversation or your favorite drink.', 'Um lugar acolhedor para tomar café da manhã, conversar ou apreciar sua bebida favorita.', 'Un lieu accueillant pour prendre le petit-déjeuner, discuter ou savourer votre boisson préférée.'],
        ['Atención cercana', 'Friendly service', 'Atendimento atencioso', 'Un accueil chaleureux'],
        ['Queremos que cada visita se convierta en una experiencia especial.', 'We want every visit to become a special experience.', 'Queremos que cada visita se transforme em uma experiência especial.', 'Nous souhaitons que chaque visite devienne une expérience spéciale.'],
        ['TE ESPERAMOS', 'WE LOOK FORWARD TO SEEING YOU', 'ESPERAMOS POR VOCÊ', 'NOUS VOUS ATTENDONS'],
        ['Tu mesa favorita', 'Your favorite table', 'Sua mesa favorita', 'Votre table préférée'],
        ['está en El Jardín.', 'is at El Jardín.', 'está no El Jardín.', 'est chez El Jardín.'],
        ['Ven a disfrutar de una experiencia fresca y llena de sabor en Cusco.', 'Join us for a fresh, flavor-filled experience in Cusco.', 'Venha desfrutar de uma experiência fresca e cheia de sabor em Cusco.', 'Venez profiter d’une expérience fraîche et pleine de saveurs à Cusco.'],
        ['Un espacio acogedor en Cusco para disfrutar sabores frescos, ingredientes locales y propuestas vegetarianas y veganas.', 'A welcoming place in Cusco to enjoy fresh flavors, local ingredients and vegetarian and vegan options.', 'Um espaço acolhedor em Cusco para apreciar sabores frescos, ingredientes locais e opções vegetarianas e veganas.', 'Un lieu accueillant à Cusco pour savourer des produits frais, des ingrédients locaux et des options végétariennes et véganes.'],
        ['Explora', 'Explore', 'Explore', 'Explorer'],
        ['Reservas', 'Reservations', 'Reservas', 'Réservations'],
        ['Visítanos', 'Visit us', 'Visite-nos', 'Rendez-nous visite'],
        ['Horario de atención', 'Opening hours', 'Horário de funcionamento', 'Horaires'],
        ['Lunes a domingo', 'Monday to Sunday', 'De segunda a domingo', 'Du lundi au dimanche'],
        ['7:00 a. m. - 11:00 p. m.', '7:00 a.m. - 11:00 p.m.', '7h às 23h', '7 h - 23 h'],
        ['Acceso administrativo', 'Admin access', 'Acesso administrativo', 'Accès administrateur'],
        ['© 2026 El Jardín. Todos los derechos reservados.', '© 2026 El Jardín. All rights reserved.', '© 2026 El Jardín. Todos os direitos reservados.', '© 2026 El Jardín. Tous droits réservés.'],
        ['Sabores frescos, momentos especiales.', 'Fresh flavors, special moments.', 'Sabores frescos, momentos especiais.', 'Saveurs fraîches, moments privilégiés.'],
        ['SABORES QUE FLORECEN', 'FLAVORS IN BLOOM', 'SABORES QUE FLORESCEM', 'DES SAVEURS QUI ÉCLOSENT'],
        ['Nuestra', 'Our', 'Nosso', 'Notre'],
        ['carta', 'menu', 'menu', 'carte'],
        ['Preparaciones frescas, bebidas especiales y opciones para disfrutar a tu ritmo.', 'Fresh dishes, special drinks and options to enjoy at your own pace.', 'Pratos frescos, bebidas especiais e opções para aproveitar no seu ritmo.', 'Des préparations fraîches, des boissons spéciales et des options à savourer à votre rythme.'],
        ['DE LA COCINA A TU MESA', 'FROM OUR KITCHEN TO YOUR TABLE', 'DA COZINHA À SUA MESA', 'DE LA CUISINE À VOTRE TABLE'],
        ['Una carta creada para', 'A menu created for', 'Um menu criado para', 'Une carte créée pour'],
        ['disfrutar.', 'enjoyment.', 'aproveitar.', 'le plaisir.'],
        ['Nuestra propuesta gastronómica fusiona la tradición peruana con ideas innovadoras. Trabajamos con ingredientes frescos y locales y ofrecemos una variedad de opciones vegetarianas y veganas.', 'Our menu blends Peruvian tradition with innovative ideas. We work with fresh, local ingredients and offer a variety of vegetarian and vegan options.', 'Nossa proposta gastronômica combina a tradição peruana com ideias inovadoras. Trabalhamos com ingredientes frescos e locais e oferecemos uma variedade de opções vegetarianas e veganas.', 'Notre cuisine associe la tradition péruvienne à des idées innovantes. Nous travaillons avec des ingrédients frais et locaux et proposons plusieurs options végétariennes et véganes.'],
        ['La disponibilidad de preparaciones y los precios vigentes se confirman directamente en el restaurante.', 'Please confirm dish availability and current prices directly with the restaurant.', 'A disponibilidade dos pratos e os preços atuais devem ser confirmados diretamente no restaurante.', 'La disponibilité des plats et les prix en vigueur sont à confirmer directement auprès du restaurant.'],
        ['PARA COMENZAR EL DÍA', 'A FRESH START TO THE DAY', 'PARA COMEÇAR O DIA', 'POUR BIEN COMMENCER LA JOURNÉE'],
        ['con energía.', 'with energy.', 'com energia.', 'plein d’énergie.'],
        ['Empieza la mañana con una propuesta fresca y equilibrada. Encuentra opciones para disfrutar sin apuro, en un ambiente acogedor en el centro de Cusco.', 'Start your morning with a fresh, balanced choice. Enjoy a relaxed meal in a welcoming setting in central Cusco.', 'Comece a manhã com uma opção fresca e equilibrada. Aproveite sem pressa em um ambiente acolhedor no centro de Cusco.', 'Commencez la matinée avec une proposition fraîche et équilibrée. Profitez d’un moment sans vous presser dans un cadre accueillant au centre de Cusco.'],
        ['Reserva para desayunar', 'Book breakfast', 'Reserve seu café da manhã', 'Réserver pour le petit-déjeuner'],
        ['FRESCURA NATURAL', 'NATURAL FRESHNESS', 'FRESCOR NATURAL', 'FRAÎCHEUR NATURELLE'],
        ['Jugos', 'Juices', 'Sucos', 'Jus'],
        ['naturales.', 'fresh.', 'naturais.', 'frais.'],
        ['Una pausa llena de color y frescura. Disfruta nuestras bebidas preparadas para acompañarte en cualquier momento del día.', 'A colorful, refreshing break. Enjoy our drinks at any time of the day.', 'Uma pausa cheia de cor e frescor. Aproveite nossas bebidas em qualquer momento do dia.', 'Une pause pleine de couleur et de fraîcheur. Savourez nos boissons à tout moment de la journée.'],
        ['Ven a probarlos', 'Come and try them', 'Venha experimentar', 'Venez les goûter'],
        ['AROMAS QUE CONECTAN', 'AROMAS THAT CONNECT', 'AROMAS QUE CONECTAM', 'DES ARÔMES QUI RASSEMBLENT'],
        ['Café de', 'Specialty', 'Café de', 'Café de'],
        ['especialidad.', 'coffee.', 'especialidade.', 'spécialité.'],
        ['Disfruta el aroma y el sabor de un buen café. Un momento para conversar, leer o simplemente hacer una pausa.', 'Enjoy the aroma and taste of good coffee. Take a moment to talk, read or simply pause.', 'Aproveite o aroma e o sabor de um bom café. Um momento para conversar, ler ou simplesmente fazer uma pausa.', 'Savourez l’arôme et le goût d’un bon café. Un moment pour discuter, lire ou simplement faire une pause.'],
        ['Encuentra tu mesa', 'Find your table', 'Encontre sua mesa', 'Trouvez votre table'],
        ['BEBIDAS ESPECIALES', 'SPECIAL DRINKS', 'BEBIDAS ESPECIAIS', 'BOISSONS SPÉCIALES'],
        ['Un sorbo de', 'A sip of', 'Um gole de', 'Une gorgée de'],
        ['bienestar.', 'well-being.', 'bem-estar.', 'bien-être.'],
        ['Dos preparaciones aromáticas para descubrir nuevos sabores.', 'Two aromatic creations to discover new flavors.', 'Duas preparações aromáticas para descobrir novos sabores.', 'Deux préparations parfumées pour découvrir de nouvelles saveurs.'],
        ['01 / ESPECIAS', '01 / SPICES', '01 / ESPECIARIAS', '01 / ÉPICES'],
        ['Té Chai', 'Chai tea', 'Chá Chai', 'Thé chai'],
        ['Té negro con canela, cardamomo, jengibre, clavo de olor y pimienta negra. Una combinación aromática y reconfortante.', 'Black tea with cinnamon, cardamom, ginger, cloves and black pepper. An aromatic and comforting blend.', 'Chá preto com canela, cardamomo, gengibre, cravo e pimenta-do-reino. Uma combinação aromática e reconfortante.', 'Thé noir à la cannelle, cardamome, gingembre, clou de girofle et poivre noir. Un mélange parfumé et réconfortant.'],
        ['02 / TRADICIÓN', '02 / TRADITION', '02 / TRADIÇÃO', '02 / TRADITION'],
        ['Leche Dorada', 'Golden milk', 'Leite Dourado', 'Lait doré'],
        ['Una bebida de inspiración ayurvédica con cúrcuma, jengibre, canela, pimienta negra y una base cremosa de leche vegetal.', 'An Ayurvedic-inspired drink with turmeric, ginger, cinnamon, black pepper and a creamy plant-based milk base.', 'Uma bebida inspirada na tradição ayurvédica, com cúrcuma, gengibre, canela, pimenta-do-reino e uma base cremosa de leite vegetal.', 'Une boisson inspirée de l’ayurvéda, à base de curcuma, gingembre, cannelle, poivre noir et lait végétal onctueux.'],
        ['ALGO RICO TE ESPERA', 'SOMETHING DELICIOUS AWAITS', 'ALGO DELICIOSO ESPERA POR VOCÊ', 'UNE DÉLICIEUSE SURPRISE VOUS ATTEND'],
        ['Ven a descubrir tu', 'Come and discover your', 'Venha descobrir seu', 'Venez découvrir votre'],
        ['nuevo favorito.', 'new favorite.', 'novo favorito.', 'nouveau favori.'],
        ['MÁS QUE UNA COMIDA', 'MORE THAN A MEAL', 'MAIS QUE UMA REFEIÇÃO', 'BIEN PLUS QU’UN REPAS'],
        ['Una experiencia', 'An experience', 'Uma experiência', 'Une expérience'],
        ['para disfrutar.', 'to enjoy.', 'para aproveitar.', 'à savourer.'],
        ['Un espacio para compartir, descubrir sabores y regalarte una pausa en Cusco.', 'A place to connect, discover flavors and treat yourself to a break in Cusco.', 'Um espaço para compartilhar, descobrir sabores e fazer uma pausa em Cusco.', 'Un lieu pour partager, découvrir des saveurs et s’offrir une pause à Cusco.'],
        ['EL ESPÍRITU DE EL JARDÍN', 'THE SPIRIT OF EL JARDÍN', 'O ESPÍRITO DO EL JARDÍN', 'L’ESPRIT D’EL JARDÍN'],
        ['Un rincón tranquilo', 'A peaceful corner', 'Um cantinho tranquilo', 'Un coin paisible'],
        ['en medio de', 'in the middle of', 'em meio à', 'au cœur de'],
        ['la ciudad.', 'the city.', 'cidade.', 'la ville.'],
        ['En El Jardín queremos que cada visita tenga su propio ritmo: un desayuno para comenzar el día, un jugo natural para refrescarte, una taza de café para conversar o una preparación saludable para compartir.', 'At El Jardín, every visit has its own rhythm: breakfast to start the day, fresh juice to refresh you, coffee to share a conversation or a wholesome dish to enjoy together.', 'No El Jardín, cada visita tem seu próprio ritmo: um café da manhã para começar o dia, um suco natural para refrescar, uma xícara de café para conversar ou um prato saudável para compartilhar.', 'Chez El Jardín, chaque visite a son propre rythme : un petit-déjeuner pour commencer la journée, un jus frais pour se rafraîchir, un café pour discuter ou un plat sain à partager.'],
        ['Nuestra cocina reúne ingredientes frescos y locales con propuestas vegetarianas y veganas, en un ambiente cálido y relajado.', 'Our kitchen brings together fresh, local ingredients and vegetarian and vegan options in a warm, relaxed atmosphere.', 'Nossa cozinha reúne ingredientes frescos e locais com opções vegetarianas e veganas, em um ambiente acolhedor e descontraído.', 'Notre cuisine réunit des ingrédients frais et locaux ainsi que des options végétariennes et véganes, dans une atmosphère chaleureuse et détendue.'],
        ['Frescura que', 'Freshness to', 'Frescor para', 'La fraîcheur à'],
        ['se comparte', 'be shared', 'compartilhar', 'partager'],
        ['MOMENTOS PARA TI', 'MOMENTS FOR YOU', 'MOMENTOS PARA VOCÊ', 'DES MOMENTS POUR VOUS'],
        ['Elige cómo quieres', 'Choose how you want to', 'Escolha como deseja', 'Choisissez comment vous souhaitez'],
        ['disfrutarlo.', 'enjoy it.', 'aproveitar.', 'en profiter.'],
        ['Mañanas con sabor', 'Flavorful mornings', 'Manhãs saborosas', 'Des matins savoureux'],
        ['Desayunos y bebidas para empezar el día con una pausa agradable.', 'Breakfast and drinks to start the day with a pleasant pause.', 'Café da manhã e bebidas para começar o dia com uma pausa agradável.', 'Des petits-déjeuners et des boissons pour commencer la journée par une pause agréable.'],
        ['Ver desayunos', 'View breakfast', 'Ver café da manhã', 'Voir les petits-déjeuners'],
        ['Cocina consciente', 'Mindful cuisine', 'Cozinha consciente', 'Cuisine responsable'],
        ['Opciones vegetarianas y veganas con ingredientes frescos y propuestas creativas.', 'Vegetarian and vegan options made with fresh ingredients and creative ideas.', 'Opções vegetarianas e veganas com ingredientes frescos e propostas criativas.', 'Des options végétariennes et véganes à base d’ingrédients frais et de créations originales.'],
        ['Explorar la carta', 'Explore the menu', 'Explorar o menu', 'Explorer la carte'],
        ['Una pausa de café', 'A coffee break', 'Uma pausa para o café', 'Une pause-café'],
        ['Café de especialidad y bebidas aromáticas para disfrutar sin apuro.', 'Specialty coffee and aromatic drinks to enjoy at your leisure.', 'Café especial e bebidas aromáticas para aproveitar sem pressa.', 'Du café de spécialité et des boissons parfumées à savourer sans se presser.'],
        ['Descubrir bebidas', 'Discover our drinks', 'Descobrir bebidas', 'Découvrir les boissons'],
        ['EN EL CENTRO DE CUSCO', 'IN THE HEART OF CUSCO', 'NO CENTRO DE CUSCO', 'AU CENTRE DE CUSCO'],
        ['Haz espacio para algo', 'Make room for something', 'Reserve espaço para algo', 'Faites place à quelque chose de'],
        ['delicioso.', 'delicious.', 'delicioso.', 'délicieux.'],
        ['Estamos en la Plaza de Armas. Te esperamos todos los días.', 'We are at Plaza de Armas. We look forward to welcoming you every day.', 'Estamos na Plaza de Armas. Esperamos por você todos os dias.', 'Nous sommes sur la Plaza de Armas. Nous vous accueillons tous les jours.'],
        ['Planear mi visita', 'Plan my visit', 'Planejar minha visita', 'Préparer ma visite'],
        ['UN LUGAR PARA COMPARTIR', 'A PLACE TO SHARE', 'UM LUGAR PARA COMPARTILHAR', 'UN LIEU À PARTAGER'],
        ['Reserva tu', 'Book your', 'Reserve sua', 'Réservez votre'],
        ['mesa.', 'table.', 'mesa.', 'table.'],
        ['Completa tus datos y solicita el horario que prefieras.', 'Fill in your details and request your preferred time.', 'Preencha seus dados e solicite o horário de sua preferência.', 'Renseignez vos coordonnées et demandez l’horaire qui vous convient.'],
        ['TE ESTAMOS ESPERANDO', 'WE ARE WAITING FOR YOU', 'ESTAMOS ESPERANDO POR VOCÊ', 'NOUS VOUS ATTENDONS'],
        ['Un buen momento', 'A good moment', 'Um bom momento', 'Un bon moment'],
        ['comienza con', 'begins with', 'começa com', 'commence avec'],
        ['una mesa.', 'a table.', 'uma mesa.', 'une table.'],
        ['Cuéntanos cuándo deseas visitarnos y cuántas personas te acompañarán. Al enviar la solicitud se abrirá WhatsApp para que puedas coordinar directamente con el restaurante.', 'Tell us when you would like to visit and how many people will join you. When you submit the request, WhatsApp will open so you can coordinate directly with the restaurant.', 'Conte quando deseja nos visitar e quantas pessoas estarão com você. Ao enviar a solicitação, o WhatsApp será aberto para que você possa combinar diretamente com o restaurante.', 'Indique quand vous souhaitez venir et combien de personnes vous accompagneront. En envoyant la demande, WhatsApp s’ouvrira afin que vous puissiez convenir des détails directement avec le restaurant.'],
        ['Lunes a domingo, 7:00 a. m. - 11:00 p. m.', 'Monday to Sunday, 7:00 a.m. - 11:00 p.m.', 'De segunda a domingo, das 7h às 23h', 'Du lundi au dimanche, de 7 h à 23 h'],
        ['¿Prefieres llamarnos?', 'Would you rather call us?', 'Prefere ligar para nós?', 'Vous préférez nous appeler ?'],
        ['¿Dónde estamos?', 'Where are we?', 'Onde estamos?', 'Où sommes-nous ?'],
        ['SOLICITUD DE RESERVA', 'RESERVATION REQUEST', 'SOLICITAÇÃO DE RESERVA', 'DEMANDE DE RÉSERVATION'],
        ['Datos de tu visita', 'Your visit details', 'Dados da sua visita', 'Détails de votre visite'],
        ['Los campos marcados con * son obligatorios.', 'Fields marked with * are required.', 'Os campos marcados com * são obrigatórios.', 'Les champs marqués d’un * sont obligatoires.'],
        ['Nombre y apellido *', 'Full name *', 'Nome e sobrenome *', 'Nom et prénom *'],
        ['Teléfono *', 'Phone *', 'Telefone *', 'Téléphone *'],
        ['Correo electrónico', 'Email address', 'E-mail', 'Adresse e-mail'],
        ['Número de personas *', 'Number of guests *', 'Número de pessoas *', 'Nombre de personnes *'],
        ['Comentarios o solicitudes especiales', 'Comments or special requests', 'Comentários ou solicitações especiais', 'Commentaires ou demandes particulières'],
        ['Enviar solicitud por WhatsApp', 'Send request via WhatsApp', 'Enviar solicitação pelo WhatsApp', 'Envoyer la demande par WhatsApp'],
        ['El envío de esta solicitud no confirma automáticamente la reserva. Espera la confirmación del restaurante.', 'Sending this request does not automatically confirm your reservation. Please wait for confirmation from the restaurant.', 'O envio desta solicitação não confirma automaticamente a reserva. Aguarde a confirmação do restaurante.', 'L’envoi de cette demande ne confirme pas automatiquement la réservation. Veuillez attendre la confirmation du restaurant.'],
        ['ESTAMOS PARA TI', 'WE ARE HERE FOR YOU', 'ESTAMOS AQUI POR VOCÊ', 'NOUS SOMMES À VOTRE ÉCOUTE'],
        ['Hablemos de', 'Let’s talk about', 'Vamos falar de', 'Parlons de'],
        ['sabores.', 'flavors.', 'sabores.', 'saveurs.'],
        ['Consultas, comentarios o simplemente un saludo. Nos encantará leerte.', 'Questions, comments or simply a hello. We would love to hear from you.', 'Dúvidas, comentários ou simplesmente um olá. Será um prazer receber sua mensagem.', 'Questions, commentaires ou simplement un bonjour. Nous serons ravis de vous lire.'],
        ['ENCUÉNTRANOS', 'FIND US', 'ENCONTRE-NOS', 'NOUS TROUVER'],
        ['Un rincón verde', 'A green corner', 'Um cantinho verde', 'Un coin de verdure'],
        ['en el corazón de', 'in the heart of', 'no coração de', 'au cœur de'],
        ['Cusco.', 'Cusco.', 'Cusco.', 'Cusco.'],
        ['Visítanos en la Plaza de Armas y disfruta una experiencia gastronómica saludable, con opciones vegetarianas y veganas, jugos naturales y café de especialidad.', 'Visit us at Plaza de Armas and enjoy healthy dining, with vegetarian and vegan options, fresh juices and specialty coffee.', 'Visite-nos na Plaza de Armas e desfrute de uma experiência gastronômica saudável, com opções vegetarianas e veganas, sucos naturais e café especial.', 'Rendez-nous visite sur la Plaza de Armas et profitez d’une expérience culinaire saine, avec des options végétariennes et véganes, des jus frais et du café de spécialité.'],
        ['Ubicación', 'Location', 'Localização', 'Adresse'],
        ['Ver en Google Maps', 'View on Google Maps', 'Ver no Google Maps', 'Voir sur Google Maps'],
        ['Teléfono', 'Phone', 'Telefone', 'Téléphone'],
        ['Correo', 'Email', 'E-mail', 'E-mail'],
        ['Horario', 'Hours', 'Horário', 'Horaires'],
        ['ESCRÍBENOS', 'WRITE TO US', 'ESCREVA PARA NÓS', 'ÉCRIVEZ-NOUS'],
        ['Déjanos un mensaje', 'Leave us a message', 'Deixe uma mensagem', 'Laissez-nous un message'],
        ['Completa el formulario y prepara tu mensaje para enviarlo por correo.', 'Fill in the form to prepare your message for email.', 'Preencha o formulário para preparar sua mensagem por e-mail.', 'Remplissez le formulaire pour préparer votre message par e-mail.'],
        ['Nombre *', 'Name *', 'Nome *', 'Nom *'],
        ['Tu mensaje *', 'Your message *', 'Sua mensagem *', 'Votre message *'],
        ['Preparar correo', 'Prepare email', 'Preparar e-mail', 'Préparer l’e-mail'],
        ['También puedes escribirnos directamente a reservas@eljardinrestaurantcusco.com.', 'You can also email us directly at reservas@eljardinrestaurantcusco.com.', 'Você também pode escrever diretamente para reservas@eljardinrestaurantcusco.com.', 'Vous pouvez également nous écrire directement à reservas@eljardinrestaurantcusco.com.'],
        ['Administración', 'Administration', 'Administração', 'Administration'],
        ['GESTIÓN DEL RESTAURANTE', 'RESTAURANT MANAGEMENT', 'GESTÃO DO RESTAURANTE', 'GESTION DU RESTAURANT'],
        ['El Jardín.', 'El Jardín.', 'El Jardín.', 'El Jardín.'],
        ['Acceso al panel interno de reservas y mensajes.', 'Access to the internal reservations and messages dashboard.', 'Acesso ao painel interno de reservas e mensagens.', 'Accès au tableau de bord interne des réservations et des messages.'],
        ['ACCESO RESTRINGIDO', 'RESTRICTED ACCESS', 'ACESSO RESTRITO', 'ACCÈS RESTREINT'],
        ['Panel de', 'Dashboard', 'Painel de', 'Tableau de'],
        ['administración.', 'administration.', 'administração.', 'administration.'],
        ['El panel administrativo utiliza PHP y MySQL. Para ingresar, primero debes ejecutar Apache y MySQL desde XAMPP y abrir el proyecto desde localhost. Si abriste el sitio haciendo doble clic en index.html, el panel no podrá iniciar desde esa modalidad.', 'The administration dashboard uses PHP and MySQL. To access it, start Apache and MySQL in XAMPP and open the project through localhost. If you opened the site by double-clicking index.php, the dashboard cannot run in that mode.', 'O painel administrativo utiliza PHP e MySQL. Para acessá-lo, primeiro inicie o Apache e o MySQL no XAMPP e abra o projeto pelo localhost. Se você abriu o site clicando duas vezes em index.php, o painel não funcionará nesse modo.', 'Le tableau de bord utilise PHP et MySQL. Pour y accéder, démarrez Apache et MySQL dans XAMPP, puis ouvrez le projet via localhost. Si vous avez ouvert le site en double-cliquant sur index.php, le tableau de bord ne peut pas fonctionner ainsi.'],
        ['Ruta local habitual:', 'Typical local address:', 'Endereço local habitual:', 'Adresse locale habituelle :'],
        ['Abrir inicio de sesión', 'Open sign in', 'Abrir login', 'Ouvrir la connexion'],
        ['El panel requiere que la base de datos esté instalada y configurada.', 'The dashboard requires the database to be installed and configured.', 'O painel exige que o banco de dados esteja instalado e configurado.', 'Le tableau de bord nécessite que la base de données soit installée et configurée.'],
        ['Idioma', 'Language', 'Idioma', 'Langue'],
        ['Selector de idioma', 'Language selector', 'Seletor de idioma', 'Sélecteur de langue'],
        ['Pregunta', 'Question', 'Pergunta', 'Question'],
        ['Asistente virtual', 'Virtual assistant', 'Assistente virtual', 'Assistant virtuel'],
        ['Cerrar asistente', 'Close assistant', 'Fechar assistente', 'Fermer l’assistant'],
        ['Abrir asistente virtual', 'Open virtual assistant', 'Abrir assistente virtual', 'Ouvrir l’assistant virtuel'],
        ['Enviar', 'Send', 'Enviar', 'Envoyer'],
        ['Abrir menú', 'Open menu', 'Abrir menu', 'Ouvrir le menu'],
        ['El Jardín, inicio', 'El Jardín, home', 'El Jardín, início', 'El Jardín, accueil'],
        ['Plato fresco y colorido de cocina saludable', 'A fresh, colorful healthy dish', 'Prato saudável, fresco e colorido', 'Un plat sain, frais et coloré'],
        ['café servido en una taza', 'coffee served in a cup', 'café servido em uma xícara', 'café servi dans une tasse'],
        ['Desayuno servido en mesa', 'Breakfast served at the table', 'Café da manhã servido à mesa', 'Petit-déjeuner servi à table'],
        ['Bebida natural de frutas', 'Fresh fruit drink', 'Bebida natural de frutas', 'Boisson naturelle aux fruits'],
        ['Taza de café de especialidad', 'Cup of specialty coffee', 'Xícara de café especial', 'Tasse de café de spécialité'],
        ['Té caliente servido en una taza', 'Hot tea served in a cup', 'Chá quente servido em uma xícara', 'Thé chaud servi dans une tasse'],
        ['Ambiente acogedor de restaurante', 'Welcoming restaurant atmosphere', 'Ambiente acolhedor de restaurante', 'Ambiance chaleureuse de restaurant'],
        ['Preparación fresca con vegetales', 'Fresh vegetable dish', 'Preparação fresca com vegetais', 'Préparation fraîche aux légumes'],
        ['Desayuno con frutas y preparaciones frescas', 'Breakfast with fruit and fresh dishes', 'Café da manhã com frutas e preparações frescas', 'Petit-déjeuner avec des fruits et des préparations fraîches'],
        ['Jugo natural de frutas', 'Fresh fruit juice', 'Suco natural de frutas', 'Jus de fruits frais'],
        ['Café servido en una taza de cerámica', 'Coffee served in a ceramic cup', 'Café servido em uma xícara de cerâmica', 'Café servi dans une tasse en céramique'],
        ['Té Chai', 'Chai tea', 'Chá Chai', 'Thé chai'],
        ['Bebida dorada con especias', 'Golden spiced drink', 'Bebida dourada com especiarias', 'Boisson dorée aux épices'],
        ['Tu nombre', 'Your name', 'Seu nome', 'Votre nom'],
        ['¿Cómo podemos llamarte?', 'What should we call you?', 'Como podemos chamar você?', 'Comment pouvons-nous vous appeler ?'],
        ['Tu número de contacto', 'Your contact number', 'Seu número de contato', 'Votre numéro de téléphone'],
        ['Cuéntanos si tienes alguna solicitud especial...', 'Tell us if you have any special requests...', 'Conte se você tem alguma solicitação especial...', 'Indiquez-nous si vous avez une demande particulière...'],
        ['¿En qué podemos ayudarte?', 'How can we help you?', 'Como podemos ajudar?', 'Comment pouvons-nous vous aider ?'],
        ['nombre@correo.com', 'name@email.com', 'nome@email.com', 'nom@courriel.com'],
        ['Teléfono (opcional)', 'Phone (optional)', 'Telefone (opcional)', 'Téléphone (facultatif)'],
        ['Correo electrónico *', 'Email address *', 'E-mail *', 'Adresse e-mail *'],
        ['Tu correo será el medio principal para enviarte la respuesta y la confirmación de tu reserva.', 'Your email will be the main way for us to send you a reply and reservation confirmation.', 'Seu e-mail será o principal meio para enviarmos a resposta e a confirmação da sua reserva.', 'Votre e-mail sera notre principal moyen de vous envoyer une réponse et la confirmation de votre réservation.'],
        ['Enviar solicitud', 'Submit request', 'Enviar solicitação', 'Envoyer la demande'],
        ['Solicitud recibida', 'Request received', 'Solicitação recebida', 'Demande reçue'],
        ['Tu solicitud fue registrada correctamente. Código de solicitud:', 'Your request was registered successfully. Request code:', 'Sua solicitação foi registrada com sucesso. Código da solicitação:', 'Votre demande a bien été enregistrée. Code de demande :'],
        ['Enviamos una copia de tu solicitud a tu correo. La reserva queda pendiente hasta que el restaurante confirme la disponibilidad.', 'We sent a copy of your request to your email. The reservation remains pending until the restaurant confirms availability.', 'Enviamos uma cópia da sua solicitação para seu e-mail. A reserva ficará pendente até que o restaurante confirme a disponibilidade.', 'Nous avons envoyé une copie de votre demande par e-mail. La réservation reste en attente jusqu’à ce que le restaurant confirme la disponibilité.'],
        ['Tu solicitud quedó guardada, pero no pudimos enviar el correo automático. El restaurante podrá revisar tu solicitud y responderte.', 'Your request was saved, but we could not send the automatic email. The restaurant can review your request and reply to you.', 'Sua solicitação foi salva, mas não foi possível enviar o e-mail automático. O restaurante poderá revisar sua solicitação e responder.', 'Votre demande a été enregistrée, mais nous n’avons pas pu envoyer l’e-mail automatique. Le restaurant pourra consulter votre demande et vous répondre.'],
        ['No se pudo registrar la solicitud. Inténtalo nuevamente o escríbenos directamente a reservas@eljardinrestaurantcusco.com.', 'We could not register your request. Please try again or email us at reservas@eljardinrestaurantcusco.com.', 'Não foi possível registrar sua solicitação. Tente novamente ou escreva para reservas@eljardinrestaurantcusco.com.', 'Nous n’avons pas pu enregistrer votre demande. Veuillez réessayer ou nous écrire à reservas@eljardinrestaurantcusco.com.'],
        ['Completa tu nombre, correo electrónico, fecha, hora y número de personas.', 'Enter your name, email address, date, time and number of guests.', 'Preencha seu nome, e-mail, data, horário e número de pessoas.', 'Renseignez votre nom, votre adresse e-mail, la date, l’heure et le nombre de personnes.'],
        ['Ingresa un correo electrónico válido.', 'Enter a valid email address.', 'Digite um endereço de e-mail válido.', 'Veuillez saisir une adresse e-mail valide.'],
        ['La fecha de reserva no puede ser anterior a hoy.', 'The reservation date cannot be earlier than today.', 'A data da reserva não pode ser anterior a hoje.', 'La date de réservation ne peut pas être antérieure à aujourd’hui.'],
        ['Selecciona una hora entre las 7:00 a. m. y las 11:00 p. m.', 'Choose a time between 7:00 a.m. and 11:00 p.m.', 'Selecione um horário entre 7h e 23h.', 'Choisissez une heure entre 7 h et 23 h.'],
        ['La reserva debe ser para un mínimo de 1 y un máximo de 20 personas.', 'Reservations must be for at least 1 and no more than 20 guests.', 'A reserva deve ser para no mínimo 1 e no máximo 20 pessoas.', 'La réservation doit concerner au minimum 1 et au maximum 20 personnes.'],
        ['Solicitud registrada', 'Request registered', 'Solicitação registrada', 'Demande enregistrée'],
        ['Teléfono de contacto (opcional)', 'Contact phone (optional)', 'Telefone para contato (opcional)', 'Téléphone de contact (facultatif)'],
        ['Si no utilizas WhatsApp, no hay problema: te responderemos por correo electrónico.', 'No WhatsApp? No problem: we will reply by email.', 'Não usa WhatsApp? Não tem problema: responderemos por e-mail.', 'Vous n’utilisez pas WhatsApp ? Aucun problème : nous vous répondrons par e-mail.'],
        ['Responderemos a tu correo electrónico para confirmar la disponibilidad.', 'We will reply to your email to confirm availability.', 'Responderemos ao seu e-mail para confirmar a disponibilidade.', 'Nous répondrons à votre e-mail pour confirmer la disponibilité.'],
        ['Cuéntanos cuándo deseas visitarnos y cuántas personas te acompañarán. Nuestro equipo revisará la disponibilidad y te responderá por correo electrónico.', 'Tell us when you would like to visit and how many people will join you. Our team will check availability and reply by email.', 'Conte quando deseja nos visitar e quantas pessoas estarão com você. Nossa equipe verificará a disponibilidade e responderá por e-mail.', 'Indiquez quand vous souhaitez venir et combien de personnes vous accompagneront. Notre équipe vérifiera les disponibilités et vous répondra par e-mail.'],
        ['Completa el formulario y te responderemos por correo electrónico.', 'Complete the form and we will reply by email.', 'Preencha o formulário e responderemos por e-mail.', 'Remplissez le formulaire et nous vous répondrons par e-mail.'],
        ['Enviar mensaje', 'Send message', 'Enviar mensagem', 'Envoyer le message'],
        ['Mensaje recibido', 'Message received', 'Mensagem recebida', 'Message reçu'],
        ['Gracias por escribirnos. Hemos registrado tu mensaje.', 'Thank you for contacting us. We have registered your message.', 'Obrigado por escrever. Registramos sua mensagem.', 'Merci de nous avoir écrit. Nous avons enregistré votre message.'],
        ['Enviamos una copia de recepción a tu correo electrónico.', 'We sent an acknowledgment to your email address.', 'Enviamos uma confirmação de recebimento para seu e-mail.', 'Nous avons envoyé un accusé de réception à votre adresse e-mail.'],
        ['No pudimos enviar el correo automático, pero tu mensaje quedó guardado para que el restaurante lo revise.', 'We could not send the automatic email, but your message was saved for the restaurant to review.', 'Não foi possível enviar o e-mail automático, mas sua mensagem foi salva para que o restaurante possa analisá-la.', 'Nous n’avons pas pu envoyer l’e-mail automatique, mais votre message a été enregistré pour que le restaurant puisse le consulter.'],
        ['Ingresa un correo electrónico válido.', 'Enter a valid email address.', 'Digite um endereço de e-mail válido.', 'Veuillez saisir une adresse e-mail valide.'],
        ['Completa tu nombre, correo y mensaje.', 'Enter your name, email and message.', 'Preencha seu nome, e-mail e mensagem.', 'Renseignez votre nom, votre adresse e-mail et votre message.'],
        ['No se pudo guardar tu mensaje. Inténtalo nuevamente o escríbenos directamente a reservas@eljardinrestaurantcusco.com.', 'Your message could not be saved. Please try again or email reservas@eljardinrestaurantcusco.com directly.', 'Não foi possível salvar sua mensagem. Tente novamente ou escreva diretamente para reservas@eljardinrestaurantcusco.com.', 'Votre message n’a pas pu être enregistré. Veuillez réessayer ou écrire directement à reservas@eljardinrestaurantcusco.com.'],
        ['Fecha *', 'Date *', 'Data *', 'Date *'],
        ['Hora *', 'Time *', 'Horário *', 'Heure *'],
        ['Número de personas *', 'Number of guests *', 'Número de pessoas *', 'Nombre de personnes *'],
        ['Los campos marcados con * son obligatorios.', 'Fields marked with * are required.', 'Os campos marcados com * são obrigatórios.', 'Les champs marqués d’un * sont obligatoires.'],
        ['El envío de esta solicitud no confirma automáticamente la reserva. Espera la confirmación del restaurante.', 'Submitting this request does not automatically confirm your reservation. Please wait for confirmation from the restaurant.', 'O envio desta solicitação não confirma automaticamente a reserva. Aguarde a confirmação do restaurante.', 'L’envoi de cette demande ne confirme pas automatiquement la réservation. Veuillez attendre la confirmation du restaurant.'],
        ['La reserva queda pendiente hasta que el restaurante confirme la disponibilidad.', 'The reservation remains pending until the restaurant confirms availability.', 'A reserva ficará pendente até que o restaurante confirme a disponibilidade.', 'La réservation reste en attente jusqu’à ce que le restaurant confirme les disponibilités.'],
        ['El envío de este formulario no confirma automáticamente tu reserva.', 'Submitting this form does not automatically confirm your reservation.', 'O envio deste formulário não confirma automaticamente sua reserva.', 'L’envoi de ce formulaire ne confirme pas automatiquement votre réservation.'],
        ['Ingresa una fecha válida.', 'Enter a valid date.', 'Digite uma data válida.', 'Veuillez saisir une date valide.'],
        ['Ingresa un número de teléfono válido o deja el campo vacío.', 'Enter a valid phone number or leave this field blank.', 'Digite um número de telefone válido ou deixe o campo em branco.', 'Saisissez un numéro de téléphone valide ou laissez ce champ vide.'],
        ['Lunes a domingo', 'Monday to Sunday', 'De segunda a domingo', 'Du lundi au dimanche'],
        ['No proporcionado', 'Not provided', 'Não informado', 'Non renseigné'],
        ['No hay correo configurado', 'No email configured', 'Nenhum e-mail configurado', 'Aucun e-mail configuré']
    ];

    const dictionaries = { en: {}, pt: {}, fr: {} };
    languageRows.forEach(function (row) {
        dictionaries.en[row[0]] = row[1];
        dictionaries.pt[row[0]] = row[2];
        dictionaries.fr[row[0]] = row[3];
    });

    const ui = {
        es: {
            language: 'Idioma', botTitle: 'Asistente El Jardín', botSubtitle: 'Estamos aquí para ayudarte', botWelcome: '¡Hola! Soy el asistente virtual de El Jardín. Puedo ayudarte con información sobre nuestra carta, horarios, ubicación y reservas. ¿Qué te gustaría saber?',
            botPlaceholder: 'Escribe tu pregunta...', botSend: 'Enviar', botOpen: 'Abrir asistente virtual', botClose: 'Cerrar asistente', botQuickMenu: 'Ver carta', botQuickBook: 'Reservar mesa', botQuickLocation: 'Ubicación', botTyping: 'Escribiendo...',
            botMenu: 'En nuestra carta encontrarás desayunos, jugos naturales, café de especialidad y bebidas como té Chai y leche dorada. También contamos con opciones vegetarianas y veganas. La disponibilidad y los precios se confirman directamente en el restaurante.',
            botHours: 'Atendemos de lunes a domingo, de 7:00 a. m. a 11:00 p. m.',
            botLocation: 'Estamos en la Plaza de Armas de Cusco, Perú. Puedes ver la ubicación en Google Maps desde nuestra página de contacto.',
            botReservation: 'Puedes solicitar una mesa en nuestra página de reservas. Completa el formulario con tu correo electrónico y el restaurante te responderá por email. No necesitas WhatsApp. La solicitud queda pendiente de confirmación.',
            botDiet: 'Sí. Nuestra propuesta incluye opciones vegetarianas y veganas. Si tienes alergias o una necesidad alimentaria específica, indícalo al personal antes de ordenar para que puedan orientarte.', botPrices: 'Los precios vigentes y la disponibilidad de los platos se confirman directamente en el restaurante. Puedes consultar por correo a reservas@eljardinrestaurantcusco.com o llamarnos al +51 953 727 595.',
            botContact: 'Puedes enviarnos un correo a reservas@eljardinrestaurantcusco.com o llamarnos al +51 953 727 595. No necesitas tener WhatsApp para reservar o contactarnos.',
            botFallback: 'Puedo ayudarte con la carta, opciones vegetarianas o veganas, horarios, ubicación, contacto y reservas. Puedes escribirnos a reservas@eljardinrestaurantcusco.com o llamarnos al +51 953 727 595.',
            botGreeting: '¡Hola! ¿En qué puedo ayudarte?', botThanks: '¡Con mucho gusto! Será un placer recibirte en El Jardín.', botMap: 'Abrir Google Maps', botMenuLink: 'Ver nuestra carta', botBookLink: 'Ir a reservas',
            alertDate: 'Selecciona una fecha igual o posterior a hoy.', alertTime: 'Selecciona una hora entre las 7:00 a. m. y las 11:00 p. m.',
            reservationFeedback: 'Completa el formulario y recibirás la respuesta del restaurante por correo electrónico.',
            contactSubject: 'Consulta desde la página web de El Jardín', reservationIntro: 'Hola, deseo solicitar una reserva en El Jardín.', nameLabel: 'Nombre', phoneLabel: 'Teléfono', emailLabel: 'Correo', dateLabel: 'Fecha', timeLabel: 'Hora', guestsLabel: 'Personas', commentsLabel: 'Comentarios', reservationEnd: 'Por favor, confirmen la disponibilidad. Gracias.', contactName: 'Nombre', contactEmail: 'Correo', contactPhone: 'Teléfono', contactMessage: 'Mensaje:'
        },
        en: {
            language: 'Language', botTitle: 'El Jardín Assistant', botSubtitle: 'We are here to help', botWelcome: 'Hello! I am El Jardín’s virtual assistant. I can help with our menu, opening hours, location and reservations. What would you like to know?',
            botPlaceholder: 'Type your question...', botSend: 'Send', botOpen: 'Open virtual assistant', botClose: 'Close assistant', botQuickMenu: 'View menu', botQuickBook: 'Book a table', botQuickLocation: 'Location', botTyping: 'Typing...',
            botMenu: 'Our menu features breakfast, fresh juices, specialty coffee and drinks such as Chai tea and golden milk. We also offer vegetarian and vegan options. Please confirm availability and prices directly with the restaurant.',
            botHours: 'We are open Monday to Sunday, from 7:00 a.m. to 11:00 p.m.',
            botLocation: 'We are located at Plaza de Armas in Cusco, Peru. You can open Google Maps from our contact page.',
            botReservation: 'You can request a table on our reservations page. Complete the form with your email address and the restaurant will reply by email. You do not need WhatsApp. Your request is subject to confirmation.',
            botDiet: 'Yes. Our menu includes vegetarian and vegan options. If you have allergies or specific dietary requirements, please tell our staff before ordering so they can guide you.', botPrices: 'Current prices and dish availability are confirmed directly by the restaurant. Email reservas@eljardinrestaurantcusco.com or call +51 953 727 595.',
            botContact: 'Email us at reservas@eljardinrestaurantcusco.com or call +51 953 727 595. You do not need WhatsApp to make a reservation or contact us.',
            botFallback: 'I can help with the menu, vegetarian or vegan options, opening hours, location, contact details and reservations. You can email reservas@eljardinrestaurantcusco.com or call +51 953 727 595.',
            botGreeting: 'Hello! How can I help you?', botThanks: 'You are very welcome! We look forward to welcoming you to El Jardín.', botMap: 'Open Google Maps', botMenuLink: 'View our menu', botBookLink: 'Go to reservations',
            alertDate: 'Please select today or a future date.', alertTime: 'Please select a time between 7:00 a.m. and 11:00 p.m.',
            reservationFeedback: 'Complete the form and the restaurant will reply to you by email.',
            contactSubject: 'Inquiry from the El Jardín website', reservationIntro: 'Hello, I would like to request a reservation at El Jardín.', nameLabel: 'Name', phoneLabel: 'Phone', emailLabel: 'Email', dateLabel: 'Date', timeLabel: 'Time', guestsLabel: 'Guests', commentsLabel: 'Comments', reservationEnd: 'Please confirm availability. Thank you.', contactName: 'Name', contactEmail: 'Email', contactPhone: 'Phone', contactMessage: 'Message:'
        },
        pt: {
            language: 'Idioma', botTitle: 'Assistente El Jardín', botSubtitle: 'Estamos aqui para ajudar', botWelcome: 'Olá! Sou o assistente virtual do El Jardín. Posso ajudar com informações sobre nosso menu, horários, localização e reservas. O que gostaria de saber?',
            botPlaceholder: 'Digite sua pergunta...', botSend: 'Enviar', botOpen: 'Abrir assistente virtual', botClose: 'Fechar assistente', botQuickMenu: 'Ver menu', botQuickBook: 'Reservar mesa', botQuickLocation: 'Localização', botTyping: 'Digitando...',
            botMenu: 'Em nosso menu você encontra café da manhã, sucos naturais, café especial e bebidas como chá Chai e leite dourado. Também temos opções vegetarianas e veganas. Confirme a disponibilidade e os preços diretamente com o restaurante.',
            botHours: 'Atendemos de segunda a domingo, das 7h às 23h.',
            botLocation: 'Estamos na Plaza de Armas, em Cusco, Peru. Você pode abrir o Google Maps pela nossa página de contato.',
            botReservation: 'Você pode solicitar uma mesa na página de reservas. Preencha o formulário com seu e-mail e o restaurante responderá por e-mail. Você não precisa de WhatsApp. A solicitação depende de confirmação.',
            botDiet: 'Sim. Nossa proposta inclui opções vegetarianas e veganas. Se você tiver alergias ou necessidades alimentares específicas, informe nossa equipe antes de fazer o pedido.', botPrices: 'Os preços atuais e a disponibilidade dos pratos devem ser confirmados diretamente no restaurante. Escreva para reservas@eljardinrestaurantcusco.com ou ligue para +51 953 727 595.',
            botContact: 'Escreva para reservas@eljardinrestaurantcusco.com ou ligue para +51 953 727 595. Você não precisa de WhatsApp para reservar ou entrar em contato.',
            botFallback: 'Posso ajudar com o menu, opções vegetarianas ou veganas, horários, localização, contato e reservas. Você pode escrever para reservas@eljardinrestaurantcusco.com ou ligar para +51 953 727 595.',
            botGreeting: 'Olá! Como posso ajudar?', botThanks: 'Por nada! Será um prazer receber você no El Jardín.', botMap: 'Abrir Google Maps', botMenuLink: 'Ver nosso menu', botBookLink: 'Ir para reservas',
            alertDate: 'Selecione hoje ou uma data futura.', alertTime: 'Selecione um horário entre 7h e 23h.',
            reservationFeedback: 'Preencha o formulário e o restaurante responderá por e-mail.',
            contactSubject: 'Consulta pelo site do El Jardín', reservationIntro: 'Olá, gostaria de solicitar uma reserva no El Jardín.', nameLabel: 'Nome', phoneLabel: 'Telefone', emailLabel: 'E-mail', dateLabel: 'Data', timeLabel: 'Horário', guestsLabel: 'Pessoas', commentsLabel: 'Comentários', reservationEnd: 'Por favor, confirmem a disponibilidade. Obrigado.', contactName: 'Nome', contactEmail: 'E-mail', contactPhone: 'Telefone', contactMessage: 'Mensagem:'
        },
        fr: {
            language: 'Langue', botTitle: 'Assistant El Jardín', botSubtitle: 'Nous sommes là pour vous aider', botWelcome: 'Bonjour ! Je suis l’assistant virtuel d’El Jardín. Je peux vous renseigner sur notre carte, nos horaires, notre adresse et les réservations. Que souhaitez-vous savoir ?',
            botPlaceholder: 'Écrivez votre question...', botSend: 'Envoyer', botOpen: 'Ouvrir l’assistant virtuel', botClose: 'Fermer l’assistant', botQuickMenu: 'Voir la carte', botQuickBook: 'Réserver une table', botQuickLocation: 'Adresse', botTyping: 'Écriture...',
            botMenu: 'Notre carte propose des petits-déjeuners, des jus frais, du café de spécialité et des boissons comme le thé chai et le lait doré. Nous proposons également des options végétariennes et véganes. Veuillez confirmer la disponibilité et les prix directement auprès du restaurant.',
            botHours: 'Nous sommes ouverts du lundi au dimanche, de 7 h à 23 h.',
            botLocation: 'Nous sommes situés sur la Plaza de Armas à Cusco, au Pérou. Vous pouvez ouvrir Google Maps depuis notre page Contact.',
            botReservation: 'Vous pouvez demander une table sur notre page Réservations. Remplissez le formulaire avec votre adresse e-mail et le restaurant vous répondra par e-mail. Vous n’avez pas besoin de WhatsApp. Votre demande doit être confirmée.',
            botDiet: 'Oui. Notre offre comprend des options végétariennes et véganes. Si vous avez des allergies ou des besoins alimentaires particuliers, veuillez en informer notre équipe avant de commander.', botPrices: 'Les prix actuels et la disponibilité des plats sont à confirmer directement auprès du restaurant. Écrivez à reservas@eljardinrestaurantcusco.com ou appelez le +51 953 727 595.',
            botContact: 'Envoyez un e-mail à reservas@eljardinrestaurantcusco.com ou appelez le +51 953 727 595. WhatsApp n’est pas nécessaire pour réserver ou nous contacter.',
            botFallback: 'Je peux vous renseigner sur la carte, les options végétariennes ou véganes, les horaires, l’adresse, le contact et les réservations. Vous pouvez écrire à reservas@eljardinrestaurantcusco.com ou appeler le +51 953 727 595.',
            botGreeting: 'Bonjour ! Comment puis-je vous aider ?', botThanks: 'Avec plaisir ! Nous serons ravis de vous accueillir chez El Jardín.', botMap: 'Ouvrir Google Maps', botMenuLink: 'Voir notre carte', botBookLink: 'Aller aux réservations',
            alertDate: 'Veuillez choisir la date du jour ou une date ultérieure.', alertTime: 'Veuillez choisir un horaire entre 7 h et 23 h.',
            reservationFeedback: 'Remplissez le formulaire et le restaurant vous répondra par e-mail.',
            contactSubject: 'Demande depuis le site web El Jardín', reservationIntro: 'Bonjour, je souhaite demander une réservation chez El Jardín.', nameLabel: 'Nom', phoneLabel: 'Téléphone', emailLabel: 'E-mail', dateLabel: 'Date', timeLabel: 'Heure', guestsLabel: 'Personnes', commentsLabel: 'Commentaires', reservationEnd: 'Veuillez confirmer la disponibilité. Merci.', contactName: 'Nom', contactEmail: 'E-mail', contactPhone: 'Téléphone', contactMessage: 'Message :'
        }
    };

    const languageNames = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français' };
    const storageKey = 'eljardin-language';
    const selector = document.getElementById('languageSelect');
    const supported = ['es', 'en', 'pt', 'fr'];
    function readSavedLanguage() {
        try { return localStorage.getItem(storageKey) || 'es'; } catch (error) { return 'es'; }
    }
    function saveLanguage(lang) {
        try { localStorage.setItem(storageKey, lang); } catch (error) { /* Language still works for this page. */ }
    }
    let currentLanguage = supported.includes(readSavedLanguage()) ? readSavedLanguage() : 'es';

    const originalText = new WeakMap();
    const originalAttributes = new WeakMap();

    function translateTextNode(node, lang) {
        if (!originalText.has(node)) originalText.set(node, node.nodeValue);
        const original = originalText.get(node);
        const key = original.replace(/\s+/g, ' ').trim();
        if (!key) return;
        const translated = lang === 'es' ? key : ((dictionaries[lang] && dictionaries[lang][key]) || key);
        const leading = (original.match(/^\s*/) || [''])[0];
        const trailing = (original.match(/\s*$/) || [''])[0];
        node.nodeValue = leading + translated + trailing;
    }

    function applyLanguage(lang) {
        if (!supported.includes(lang)) lang = 'es';
        currentLanguage = lang;
        saveLanguage(lang);
        document.documentElement.lang = lang;
        if (selector) selector.value = lang;
        const languageField = document.getElementById('formLanguage');
        if (languageField) languageField.value = lang;

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                const parent = node.parentElement;
                if (!parent || parent.closest('script,style,textarea,[data-no-translate]')) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);
        textNodes.forEach(function (node) { translateTextNode(node, lang); });

        document.querySelectorAll('[placeholder], [aria-label], [alt], [title]').forEach(function (element) {
            ['placeholder', 'aria-label', 'alt', 'title'].forEach(function (attribute) {
                if (!element.hasAttribute(attribute)) return;
                let saved = originalAttributes.get(element);
                if (!saved) { saved = {}; originalAttributes.set(element, saved); }
                if (saved[attribute] === undefined) saved[attribute] = element.getAttribute(attribute);
                const original = saved[attribute];
                const translated = lang === 'es' ? original : ((dictionaries[lang] && dictionaries[lang][original]) || original);
                element.setAttribute(attribute, translated);
            });
        });

        const titleMap = {
            'El Jardín | Cocina saludable en el corazón de Cusco': { en: 'El Jardín | Healthy cuisine in the heart of Cusco', pt: 'El Jardín | Cozinha saudável no coração de Cusco', fr: 'El Jardín | Cuisine saine au cœur de Cusco' },
            'Nuestra carta | El Jardín': { en: 'Our menu | El Jardín', pt: 'Nosso menu | El Jardín', fr: 'Notre carte | El Jardín' },
            'Experiencias | El Jardín': { en: 'Experiences | El Jardín', pt: 'Experiências | El Jardín', fr: 'Expériences | El Jardín' },
            'Reserva tu mesa | El Jardín': { en: 'Book your table | El Jardín', pt: 'Reserve sua mesa | El Jardín', fr: 'Réservez votre table | El Jardín' },
            'Contacto | El Jardín': { en: 'Contact | El Jardín', pt: 'Contato | El Jardín', fr: 'Contact | El Jardín' },
            'Administración | El Jardín': { en: 'Administration | El Jardín', pt: 'Administração | El Jardín', fr: 'Administration | El Jardín' }
        };
        const originalTitle = document.body.getAttribute('data-page-title') || document.title.replace(/ \| El Jardín$/, ' | El Jardín');
        if (lang === 'es') {
            const reverseTitle = Object.keys(titleMap).find(function (key) { return titleMap[key].en === document.title || titleMap[key].pt === document.title || titleMap[key].fr === document.title; });
            if (reverseTitle) document.title = reverseTitle;
        } else {
            const key = Object.keys(titleMap).find(function (item) { return document.title === item || titleMap[item].en === document.title || titleMap[item].pt === document.title || titleMap[item].fr === document.title; });
            if (key) document.title = titleMap[key][lang];
        }

        const description = document.querySelector('meta[name="description"]');
        if (description) {
            const descriptions = {
                es: description.getAttribute('data-es') || description.getAttribute('content'),
                en: 'El Jardín in Cusco: healthy cuisine, vegetarian and vegan options, breakfast, fresh juices and specialty coffee.',
                pt: 'El Jardín em Cusco: cozinha saudável, opções vegetarianas e veganas, café da manhã, sucos naturais e café especial.',
                fr: 'El Jardín à Cusco : cuisine saine, options végétariennes et véganes, petits-déjeuners, jus frais et café de spécialité.'
            };
            if (!description.hasAttribute('data-es')) description.setAttribute('data-es', description.getAttribute('content'));
            description.setAttribute('content', descriptions[lang]);
        }

        updateChatLanguage();
    }

    window.elJardinLanguage = function () { return currentLanguage; };
    window.elJardinT = function (key) {
        const dictionary = ui[currentLanguage] || ui.es;
        return dictionary[key] || ui.es[key] || key;
    };

    function addChatbot() {
        if (document.getElementById('eljardinChatbot')) return;
        const wrapper = document.createElement('div');
        wrapper.id = 'eljardinChatbot';
        wrapper.className = 'chatbot';
        wrapper.innerHTML = `
            <button class="chatbot__launcher" type="button" aria-expanded="false" aria-controls="chatbotPanel" aria-label="Abrir asistente virtual"><i class="fa-solid fa-comments"></i><span class="chatbot__launcher-text">Chat</span></button>
            <section class="chatbot__panel" id="chatbotPanel" aria-label="Asistente virtual" hidden>
                <header class="chatbot__header"><span class="chatbot__avatar"><i class="fa-solid fa-leaf"></i></span><div><strong class="chatbot__title"></strong><small class="chatbot__subtitle"></small></div><button class="chatbot__close" type="button" aria-label="Cerrar asistente"><i class="fa-solid fa-xmark"></i></button></header>
                <div class="chatbot__messages" role="log" aria-live="polite"></div>
                <div class="chatbot__quick"><button type="button" data-chat="menu"></button><button type="button" data-chat="book"></button><button type="button" data-chat="location"></button></div>
                <form class="chatbot__form"><input type="text" maxlength="500" autocomplete="off" aria-label="Pregunta"/><button type="submit" aria-label="Enviar"><i class="fa-solid fa-paper-plane"></i></button></form>
                <div class="chatbot__foot">El Jardín · Cusco</div>
            </section>`;
        document.body.appendChild(wrapper);

        const launcher = wrapper.querySelector('.chatbot__launcher');
        const panel = wrapper.querySelector('.chatbot__panel');
        const close = wrapper.querySelector('.chatbot__close');
        const form = wrapper.querySelector('.chatbot__form');
        const input = form.querySelector('input');
        const messages = wrapper.querySelector('.chatbot__messages');

        function openChat() {
            panel.hidden = false;
            launcher.setAttribute('aria-expanded', 'true');
            launcher.classList.add('is-open');
            input.focus();
            if (!messages.children.length) addMessage('bot', window.elJardinT('botWelcome'));
        }
        function closeChat() {
            panel.hidden = true;
            launcher.setAttribute('aria-expanded', 'false');
            launcher.classList.remove('is-open');
        }
        function addMessage(type, text) {
            const message = document.createElement('div');
            message.className = 'chatbot__message chatbot__message--' + type;
            message.textContent = text;
            messages.appendChild(message);
            messages.scrollTop = messages.scrollHeight;
        }
        function answerQuestion(raw) {
            const text = raw.toLocaleLowerCase();
            const has = function (terms) { return terms.some(function (term) { return text.includes(term); }); };
            if (has(['hola', 'buenas', 'buenos días', 'buen día', 'hello', 'hi ', 'good morning', 'olá', 'bom dia', 'boa tarde', 'boa noite', 'oi ', 'bonjour', 'salut'])) return window.elJardinT('botGreeting');
            if (has(['gracias', 'thanks', 'thank you', 'obrigad', 'merci'])) return window.elJardinT('botThanks');
            if (has(['carta', 'menu', 'menú', 'comida', 'food', 'dish', 'drink', 'bebida', 'prato', 'cardápio', 'carte', 'boisson', 'repas'])) return window.elJardinT('botMenu');
            if (has(['hora', 'horario', 'abren', 'cierran', 'open', 'close', 'hours', 'opening', 'horário', 'funcionamento', 'heures', 'ouvert', 'ferme'])) return window.elJardinT('botHours');
            if (has(['donde', 'dónde', 'ubicacion', 'ubicación', 'direccion', 'dirección', 'llegar', 'mapa', 'location', 'address', 'where', 'endereço', 'localização', 'onde', 'mapa', 'adresse', 'où', 'situe'])) return window.elJardinT('botLocation');
            if (has(['reserva', 'reservar', 'mesa', 'booking', 'book', 'table', 'reservation', 'reservar', 'réservation', 'réserver', 'table'])) return window.elJardinT('botReservation');
            if (has(['vegano', 'vegana', 'vegetariano', 'vegetariana', 'vegan', 'vegetarian', 'plant-based', 'sin carne', 'végétar', 'végane', 'végétalien', 'alergia', 'allergy', 'allergie'])) return window.elJardinT('botDiet');
            if (has(['precio', 'precios', 'cuánto', 'cuanto', 'how much', 'price', 'cost', 'preço', 'quanto', 'valor', 'prix', 'combien', 'tarifa'])) return window.elJardinT('botPrices');
            if (has(['telefono', 'teléfono', 'contacto', 'contact', 'phone', 'email', 'correo', 'whatsapp', 'telefone', 'contato', 'téléphone', 'courriel'])) return window.elJardinT('botContact');
            return window.elJardinT('botFallback');
        }

        launcher.addEventListener('click', function () { panel.hidden ? openChat() : closeChat(); });
        close.addEventListener('click', closeChat);
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            const value = input.value.trim();
            if (!value) return;
            addMessage('user', value);
            input.value = '';
            addMessage('bot', answerQuestion(value));
        });
        wrapper.querySelectorAll('[data-chat]').forEach(function (button) {
            button.addEventListener('click', function () {
                const action = button.getAttribute('data-chat');
                if (action === 'menu') { window.location.href = 'carta.php'; return; }
                if (action === 'book') { window.location.href = 'reservas.php'; return; }
                if (action === 'location') { window.open('https://www.google.com/maps/search/?api=1&query=El+Jardin+Restaurant+Cusco', '_blank', 'noopener,noreferrer'); return; }
            });
        });
        updateChatLanguage();
    }

    function updateChatLanguage() {
        const wrapper = document.getElementById('eljardinChatbot');
        if (!wrapper) return;
        const t = window.elJardinT;
        wrapper.querySelector('.chatbot__title').textContent = t('botTitle');
        wrapper.querySelector('.chatbot__subtitle').textContent = t('botSubtitle');
        wrapper.querySelector('.chatbot__form input').placeholder = t('botPlaceholder');
        wrapper.querySelector('.chatbot__form button').setAttribute('aria-label', t('botSend'));
        wrapper.querySelector('.chatbot__launcher').setAttribute('aria-label', t('botOpen'));
        wrapper.querySelector('.chatbot__close').setAttribute('aria-label', t('botClose'));
        wrapper.querySelector('.chatbot__panel').setAttribute('aria-label', t('botTitle'));
        wrapper.querySelector('.chatbot__form input').setAttribute('aria-label', t('botPlaceholder'));
        wrapper.querySelector('[data-chat="menu"]').textContent = t('botQuickMenu');
        wrapper.querySelector('[data-chat="book"]').textContent = t('botQuickBook');
        wrapper.querySelector('[data-chat="location"]').textContent = t('botQuickLocation');
    }

    if (selector) selector.addEventListener('change', function () { applyLanguage(selector.value); });
    addChatbot();
    applyLanguage(currentLanguage);
})();

// Edite este arquivo para personalizar o portfólio. Links vazios não são exibidos como botões ativos.
export const profile = {
  brand: 'numbsidex', name: 'numb', loader: 'JOTA',
  headline: 'Desenvolvedor, criador de projetos digitais e entusiasta de tecnologia.',
  words: ['Desenvolvimento', 'Minecraft', 'Plugins', 'Tecnologia'],
  about: ['Sou o numb. Gosto de entender como as coisas funcionam e transformar ideias em projetos que posso testar, melhorar e compartilhar.', 'Tenho interesse em programação, desenvolvimento de sistemas e criação de servidores Minecraft. A Ruptura MC é um dos projetos em que exploro essas áreas, da configuração de plugins à experiência de quem joga.'],
  contacts: { discord: '', github: '', instagram: '', email: '' },
};
export const skills = [
  {icon:'blocks',title:'Plugins Minecraft',description:'Mecânicas, comandos e funcionalidades para servidores.'},
  {icon:'coffee',title:'Java',description:'Interesse em desenvolvimento de plugins e lógica de programação.'},
  {icon:'code',title:'Desenvolvimento web',description:'Interfaces, sites e experiências digitais.'},
  {icon:'server',title:'Configuração de servidores',description:'Estrutura, permissões e integração de sistemas.'},
  {icon:'users',title:'Comunidades',description:'Organização e gerenciamento de comunidades de jogos.'},
  {icon:'bot',title:'Bots para Discord',description:'Automação e funcionalidades para comunidades.'},
  {icon:'workflow',title:'Sistemas personalizados',description:'Soluções voltadas às necessidades de cada projeto.'},
  {icon:'settings',title:'Otimização de plugins',description:'Configuração, compatibilidade e análise de desempenho.'},
] as const;
export type Project = {id:string; title:string; category:string; description:string; details:string; image:string; tech:string[]; status:'active'|'planned'; url?:string};
export const projects: Project[] = [
  {id:'ruptura', title:'Ruptura MC', category:'SERVIDOR MINECRAFT', description:'Servidor Semi Anarquia com PvP competitivo, economia, eventos, sistemas personalizados e acesso Java e Bedrock.', details:'A Ruptura MC é um projeto de servidor Semi Anarquia. A proposta é unir liberdade de jogo, competição e sistemas que incentivem a comunidade a evoluir. O projeto reúne configuração de plugins, economia, eventos e integração entre Java e Bedrock.', image:'/images/ruptura.svg', tech:['Minecraft','Paper','Java','Geyser'], status:'active', url:''},
  {id:'plugins', title:'Plugins personalizados', category:'EM PLANEJAMENTO', description:'Espaço para futuros plugins, comandos e mecânicas de Minecraft.', details:'Esta seção será atualizada quando houver plugins prontos para apresentar. Nenhuma entrega ou lançamento é anunciado por enquanto.', image:'/images/plugins.svg', tech:['Java','Minecraft'], status:'planned'},
  {id:'bots', title:'Bots para Discord', category:'EM PLANEJAMENTO', description:'Espaço reservado para ferramentas de automação e gestão de comunidades.', details:'Aqui ficarão futuros projetos de bots, com descrição e links quando estiverem disponíveis.', image:'/images/bots.svg', tech:['Discord','Automação'], status:'planned'},
  {id:'web', title:'Projetos web', category:'EM PLANEJAMENTO', description:'Espaço para novos sites, interfaces e sistemas digitais.', details:'Esta área é reservada para futuros trabalhos web. As tecnologias abaixo representam áreas de interesse, não entregas concluídas.', image:'/images/web.svg', tech:['React','TypeScript'], status:'planned'},
];

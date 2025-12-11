import axios from 'axios';

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

const api = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
});

// Lista de conteúdos em português para substituir o Lorem Ipsum
const ptPosts = [
    {
        title: "O que é React Native?",
        body: "React Native é um framework para criar aplicativos nativos usando React. Ele permite desenvolver para Android e iOS com uma base de código única."
    },
    {
        title: "Vantagens do TypeScript",
        body: "TypeScript adiciona tipagem estática ao JavaScript, o que ajuda a prevenir erros durante o desenvolvimento e melhora a qualidade do código."
    },
    {
        title: "Navegação com React Navigation",
        body: "O React Navigation é a biblioteca padrão para roteamento e navegação em apps React Native, oferecendo pilhas, abas e gavetas fáceis de configurar."
    },
    {
        title: "Estilizando com React Native Paper",
        body: "React Native Paper é uma biblioteca de componentes de UI de alta qualidade compatível com as diretrizes do Material Design."
    },
    {
        title: "Consumindo APIs com Axios",
        body: "Axios é um cliente HTTP baseado em promessas que simplifica o consumo de APIs REST, com suporte a interceptadores e tratamento automático de JSON."
    },
    {
        title: "Hooks no React",
        body: "Hooks são funções que permitem ligar-se aos recursos de estado e ciclo de vida do React a partir de componentes funcionais."
    },
    {
        title: "Gerenciamento de Estado",
        body: "Para apps complexos, bibliotecas como Redux, Zustand ou Context API ajudam a manter o estado global da aplicação organizado e previsível."
    }
];

export const getPosts = async (): Promise<Post[]> => {
    try {
        const response = await api.get<Post[]>('/posts');

        // Mapeia os posts originais (em latim) para o conteúdo em português
        const localizedPosts = response.data.map((post, index) => {
            const ptContent = ptPosts[index % ptPosts.length];
            return {
                ...post,
                title: ptContent.title,
                body: ptContent.body,
            };
        });

        return localizedPosts;
    } catch (error) {
        console.error('Error fetching posts:', error);
        throw error;
    }
};

export default api;

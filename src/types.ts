import { Post } from './services/api';

export type RootStackParamList = {
    Home: undefined;
    Details: { post: Post };
};

import { Routes } from '@angular/router';
import { ArticleDetailPage } from './pages/article-detail/article-detail';
import { ArticlesPage } from './pages/articles/articles';
import { HomePage } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'artigos',
    component: ArticlesPage,
  },
  {
    path: 'artigos/:slug',
    component: ArticleDetailPage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];

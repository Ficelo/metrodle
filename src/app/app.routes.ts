import { Routes } from '@angular/router';
import { MetroPage } from './pages/metro-page/metro-page';
import { Wip } from './pages/wip/wip';

export const routes: Routes = [
    {
        path: '', // TODO : change to metro when home page is done
        component: MetroPage
    },
    {
        path: 'metro',
        component: MetroPage
    },
    {
        path: 'rer',
        component: Wip
    },
    {
        path: 'map',
        component: Wip
    },
    {
        path: 'tram',
        component: Wip
    },
    {
        path: 'infos',
        component: Wip
    }
];

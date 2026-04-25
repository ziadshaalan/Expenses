import { Routes } from '@angular/router';
import { Login } from './component/login/login';
import { Signup } from './component/signup/signup';
import { TransactionList } from './component/transaction-list/transaction-list';
import { TransactionForm } from './component/transaction-form/transaction-form';
import { authGuard } from './gurads/auth.guard';


export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },
    {
        path: 'signup',
        component: Signup
    },
    {
        path: 'transactions',
        component: TransactionList,
        canActivate: [authGuard]
    },
    {
        path: 'add',
        component: TransactionForm,
        canActivate: [authGuard]

    },
    {
        path: 'edit/:id',
        component: TransactionForm,
        canActivate: [authGuard]

    },
    // {
    //     path: '',
    //     redirectTo: '/transactions',
    //     pathMatch: 'full'
    //     canActivate: [authGuard]

    // },
    {
        path: '**',
        redirectTo:'/transactions'
         
    },






];

import { inject } from "@angular/core"
import { Auth } from "../services/auth"
import { Router } from "@angular/router"
import { flush } from "@angular/core/testing"

// Guard function — blocks unauthenticated users from accessing protected routes

export const authGuard = () => {
    const authService = inject(Auth)
    const router = inject(Router)

    if(authService.isAuthenticated()){
        return true; 
    }

    router.navigate(['/login']);
    return false;

}
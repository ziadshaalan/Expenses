import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { Auth } from "../services/auth";

// Intercepts every outgoing HTTP request in the app
// If token exists in localStorage, clones the request and attaches it as Authorization header before sending

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(Auth);
    const token = authService.getToken();

    if(token){
        req = req.clone({
            setHeaders: {
                authorization: `bearer ${token}`
            }

        })
    }

    return next(req);

}
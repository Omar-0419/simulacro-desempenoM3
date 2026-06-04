import { login } from "./views/login";

const routes = {
    '/': login
} 

export function router(){
    const path = window.location.pathname
    const view = routes[path]
    document.getElementById("app").innerHTML = view()
}

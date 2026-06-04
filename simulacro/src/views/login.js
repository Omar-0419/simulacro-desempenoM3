export function login(){
    return `
    <div class="flex h-screen items-center justify-center">
        <form id="formLogin" class="flex flex-col items-center border p-3 gap-3 rounded-xl">
            <label>Email</label>
            <input id="email" class="border rounded-xl p-2" type="email" placeholder="example@email.com" required>
            <label>Password</label>
            <input id="password" class="border rounded-xl p-2" type="password" placeholder="*******" required>      
            <button type="submit" class="border p-1 w-full rounded-2xl bg-cyan-400 hover:bg-cyan-600 cursor-pointer">Login</button>
        
        </form>
    </div>
    `
}

export function validateUser(){

}
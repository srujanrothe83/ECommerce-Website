import React, { createContext, useState } from 'react'

export const AuthContext = createContext(null)

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(
        localStorage.getItem("currentemail") ? { email: localStorage.getItem("currentemail")} : null
    )

    function signUp(email, password) {
        const users = JSON.parse(localStorage.getItem("users") || "[]")
        if (users.find(u => u.email === email)){
            return {success: false , error:"Email already exists"}
        }
        const newUser = { email, password }
        users.push(newUser)
        localStorage.setItem("users", JSON.stringify(users))
        localStorage.setItem("currentemail" , email)
        setUser({email})

        return {success : true}
    }

    function login(email,password){
        const users = JSON.parse(localStorage.getItem("users") || "[]")
        const user = users.find(u => u.email === email && u.password === password);
        if (!user){
            return {success: false , error:"Invalid email or password"}
        }
        localStorage.setItem("currentemail",email)
        setUser({email})
        return {success:true}
    }

    function logout(){
        localStorage.removeItem("currentemail")
        setUser(null)
    }

    return <AuthContext.Provider value={{ signUp, logout, login, user }}>{children}</AuthContext.Provider>
}

export default AuthProvider
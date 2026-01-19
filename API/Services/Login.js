import api from "../base"
import * as SecureStore from "expo-secure-store"

export const login = async (correo, pwd)=>{
    const response = await api.post("/api/auth/login",{
      correo: correo,
      pwd: pwd
      

    });

    const token= response.data.token

    await SecureStore.setItemAsync("token", token)

    return response.data
    console.log("Payload enviado:", { correo, password });
};

export const logout = async ()=> {
    await SecureStore.deleteItemAsync("token");
}
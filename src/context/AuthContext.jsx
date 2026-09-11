import React, { createContext ,useContext,useState} from 'react';
import { MockUsers } from '../components/layout/menuConfig'
import { create } from 'zustand'
import { LogIn, User } from 'lucide-react';

const AuthContaxt= createContext(null);
export const AuthProvider =({Children})=>{
    const [User,setUser] = useState(null);
    const login =(email,password)=>{
        const founduser =MockUsers.find((u) => u.email === email && u.password === password);
        if(founduser){
            setUser(founduser);
            return{success:true, role:founduser.role};
        }
        return{success:false,message:"البريد الاكتروني او كلمة المرور غير صحيحة "};
    };
    const loginAsRole = (role) => {
        const founduser = MockUsers.find((u)=> u.role === role);
        if(founduser){
            setUser(founduser);
        }
    };
    const logout =()=> {
        setUser(null);
    }


  return (
  <AuthContaxt.Provider value={{User, login , loginAsRole, logout}}>
    {Children}
  </AuthContaxt.Provider>
  );
};

export const useAuth = ()=> useContext(Authcontaxt);
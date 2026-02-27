import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "../integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";

interface AuthCtx { user:User|null; session:Session|null; loading:boolean; signIn:(e:string,p:string)=>Promise<any>; signUp:(e:string,p:string,n:string)=>Promise<any>; signOut:()=>Promise<void>; }
const Ctx = createContext<AuthCtx|undefined>(undefined);

export function AuthProvider({children}:{children:ReactNode}) {
  const [user, setUser] = useState<User|null>(null);
  const [session, setSession] = useState<Session|null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({data:{session:s}}) => { setSession(s); setUser(s?.user??null); setLoading(false); });
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_,s) => { setSession(s); setUser(s?.user??null); setLoading(false); });
    return () => subscription.unsubscribe();
  }, []);

  return <Ctx.Provider value={{
    user, session, loading,
    signIn: (e,p) => supabase.auth.signInWithPassword({email:e,password:p}),
    signUp: (e,p,n) => supabase.auth.signUp({email:e,password:p,options:{data:{full_name:n}}}),
    signOut: () => supabase.auth.signOut().then(()=>{}),
  }}>{children}</Ctx.Provider>;
}
export function useAuth() { const c = useContext(Ctx); if(!c) throw new Error("useAuth outside AuthProvider"); return c; }

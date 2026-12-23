import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUB_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Supabase ENV variables are missing!')
}

async function connectUser(){
  const {data: {session}, error} = await db.auth.getSession();
    if(!session){
        console.log("Пользователь не авторизован. Пожалуйста, войдите в систему.");
        return;
    }
    try {
        const userId = session.user.id;
        const { data, error } = await db.from('users').select('*').eq('id', userId).single();
        if (error) {
            console.error("Ошибка при подключении к Supabase:", error);
            return;
        }
        return data;
    } catch (err) {
        console.error("Произошла ошибка при тестировании подключения к Supabase:", err);
    }
}

export const db = createClient(supabaseUrl, supabaseKey)
export { connectUser }
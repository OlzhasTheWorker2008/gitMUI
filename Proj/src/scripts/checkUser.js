import {db} from './supabaseClient.js';
const userRole = await getUserRole();
export { userRole };
async function getUserRole(){
    const {data: {session}, error} = await db.auth.getSession();
    if(!session || error){
        console.error('No active session found');
        return "guest";
    }
    const userId = session.user.id;
    const {data, error: roleError} = await db.from('users').select('user_role').eq('id', userId).maybeSingle();
    if(roleError || !data){
        console.error('Error fetching user role:', roleError);
        return "guest";
    }
    return data.user_role;
}
async function removeHigherElements(){
    if(userRole !== "admin"){
        //Подобных проверок будет для каждой роли, в случае отсутствия роли у юзера ему уберет элемент с сайта. В осном это бокавая панель
        const elementsToHide = document.querySelectorAll(".forAdmin");
        elementsToHide.forEach(element => {
            element.style.display = "none";
        });
    }
}
removeHigherElements();
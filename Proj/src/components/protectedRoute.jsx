import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { db } from '../scripts/supabaseClient.js';

function ProtectedRoute({ children, allowedRoles }) {
    const [userRole, setUserRole] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkUser() {
            const { data: { session }, error } =await db.auth.getSession();
            if (error || !session) {
                setUserRole("guest");
                setLoading(false);
                return;
            }

            const { data, error: roleError } = await db.from('users').select('user_role').eq('id', session.user.id).maybeSingle();

            if (roleError || !data) {
                setUserRole("guest");
            } else {
                setUserRole(data.user_role);
            }
            setLoading(false);
        }
        checkUser();
    }, []);
    if (loading) {
        return <p>Загрузка...</p>;
    }
    if (!allowedRoles.includes(userRole)) {
        return <Navigate to="/" replace />;
    }
    return children;
}
export default ProtectedRoute;
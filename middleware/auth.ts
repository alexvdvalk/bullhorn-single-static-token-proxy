import type { Context, Next } from 'hono';
import { getBullhornCredentialStore } from '../BullhornCredentialStore';


/**
 * Middleware to extract the bearer token from the Authorization header
 * @param c - Hono context
 * @param next - Next function in the middleware chain
 * @returns Promise<void>
 */
export async function authMiddleware(c: Context, next: Next) {


    // Get bearer token from Authorization header
    const authHeader = c.req.header('Authorization') || c.req.query('token');
    let appToken: string | undefined = undefined;
    if (authHeader) {
        appToken = authHeader.replace('Bearer ', '');
    }
    if (!appToken || appToken === '') {
        return c.json({ error: 'Missing or invalid Authorization header' }, 401);
    }

    const StaticToken = process.env.STATIC_TOKEN;
    if (appToken != StaticToken) {
        return c.json({ error: 'Invalid app token' }, 401);
    }

    const credentials = getBullhornCredentialStore();
    c.set('bullhorn_credentials', credentials);
    await next();


}

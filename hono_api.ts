import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { getBHToken, getCluster } from 'bullhorn-api-helper';
import { proxy } from 'hono/proxy'
import { logger } from 'hono/logger'

type Variables = {
    bullhorn_credentials: {
        BhRestToken: string,
        restUrl: string
    }
}

const app = new Hono<{ Variables: Variables }>();
// Enable CORS
app.use('*', cors());
app.use(logger())

// Health check endpoint
app.get('/health', (c) => {
    return c.json({ status: 'ok' });
});


app.get('/logout', async (c) => {
    return c.json({ error: 'Not allowed' }, 501);
})

// Proxy endpoint
import { authMiddleware } from './middleware/auth';

app.all('*', authMiddleware, async (c) => {
    try {
        const credentials = c.get('bullhorn_credentials')
        const res = await proxy(
            `${credentials.restUrl}/${c.req.path}?${new URLSearchParams(c.req.query()).toString()}`,
            {
                method: c.req.method,
                headers: {
                    ...Object.fromEntries(
                        Object.entries(c.req.header())
                            .filter(([key]) => !['host', 'connection'].includes(key.toLowerCase()))
                    ),
                    'BhRestToken': credentials.BhRestToken,
                },
                body: ['GET', 'HEAD'].includes(c.req.method) ? null : await c.req.text()
            }
        )
        return res
    } catch (error) {
        console.error('Error in proxy:', error);
        return c.json({ error: 'Proxy request failed' }, 500);
    }
});

export default {
    port: process.env.API_PORT || 3000,
    fetch: app.fetch,
}




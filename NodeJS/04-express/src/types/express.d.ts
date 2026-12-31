declare global {
    namespace Express {
        interface Request {
            requestStartedAt?: number;
        }
    }
}
export {}
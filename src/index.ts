import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import { AcmePayClient, ChargeRequest, ChargeResponse } from "@acmepay/sdk";

const PORT: number = Number(process.env.PORT ?? 3000);
const ACMEPAY_API_KEY: string | undefined = process.env.ACMEPAY_API_KEY;

if (!ACMEPAY_API_KEY) {
    throw new Error("ACMEPAY_API_KEY is required");
}

const acmepay: AcmePayClient = new AcmePayClient({
    apiKey: ACMEPAY_API_KEY,
    timeoutMs: 10_000,
});

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/healthz", (_req: Request, res: Response): void => {
    res.json({ status: "ok" });
});

app.post("/charges", async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { amount, currency, source, description } = req.body as ChargeRequest;

        if (typeof amount !== "number" || amount <= 0) {
            res.status(400).json({ error: "amount must be a positive number" });
            return;
        }

        const charge: ChargeResponse = await acmepay.charges.create({
            amount,
            currency,
            source,
            description,
        });

        res.status(201).json(charge);
    } catch (error) {
        next(error);
    }
});

app.get("/charges/:id", async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const charge: ChargeResponse = await acmepay.charges.retrieve(req.params.id);
        res.json(charge);
    } catch (error) {
        next(error);
    }
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction): void => {
    console.error("unhandled error", err);
    res.status(500).json({ error: err.message });
});

app.listen(PORT, (): void => {
    console.log(`ecommerce-api listening on :${PORT}`);
});

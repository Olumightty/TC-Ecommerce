import { Request, Response } from "express";
import axios from "axios";

export async function proxyRequest(
  req: Request,
  res: Response,
  targetBaseUrl: string
) {
  try {
    const response = await axios({
      method: req.method as any,
      url: `${targetBaseUrl}${req.originalUrl}`,
      headers: {
        ...req.headers,
        host: undefined
      },
      data: req.body,
      params: req.query,
      validateStatus: () => true
    });

    res.status(response.status).send(response.data);
  } catch (err: any) {
    res.status(502).json({
      error: "Bad Gateway",
      message: err.message
    });
  }
}

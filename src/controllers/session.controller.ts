import { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler";
import * as sessionService from "../services/session.service";

export const createSession = asyncHandler(
    async (req: Request, res: Response) => {

        const session = await sessionService.createSession(req.body);

        res.status(201).json({
            success: true,
            data: session,
        });

    }
);

export const bookSession = asyncHandler(async (req, res) => {

    const session = await sessionService.bookSession(
        req.params.id as string,
        req.body.userId as string
    );

    res.status(200).json({
        success: true,
        data: session,
    });

});

export const completeSession = asyncHandler(async (req, res) => {

    const session =
        await sessionService.completeSession(req.params.id as string);

    res.json({
        success: true,
        data: session,
    });

});

export const getAvailableSessions = asyncHandler(
  async (req, res) => {

    const sessions =
      await sessionService.getAvailableSessions(
        req.query.dateTimestamp as string
      );

    res.json({
      success: true,
      data: sessions,
    });

  }
);
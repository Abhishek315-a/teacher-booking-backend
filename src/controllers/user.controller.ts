import { Request, Response } from "express";
import * as userService from "../services/user.service";
import * as sessionService from "../services/session.service";
import asyncHandler from "../utils/asyncHandler";

export const createUser = asyncHandler(async (req, res) => {
    const user = await userService.createUser(req.body);

    res.status(201).json({
        success: true,
        data: user,
    });
});

export const getUserSessions = asyncHandler(
    async (req, res) => {

        const sessions =
            await sessionService.getUserSessions(
                req.params.id as string
            );

        res.json({
            success: true,
            data: sessions[0] || {
                upcomingSessions: [],
                completedSessions: [],
            },
        });

    }
);
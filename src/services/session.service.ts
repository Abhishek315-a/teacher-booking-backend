import Session from "../models/Session";
import { Teacher, ITeacher } from "../models/Teachers";
import ApiError from "../utils/ApiError";
import { SessionStatus } from "../utils/sessionStatus";
import User from "../models/Users";
import mongoose from "mongoose";

export const createSession = async (sessionData: any) => {

    // Check teacher exists
    const teacher = await Teacher.findById(sessionData.teacherId);

    if (!teacher) {
        throw new ApiError(404, "Teacher not found"); 
    }

    const startTime = new Date(sessionData.startTime);
    const endTime = new Date(sessionData.endTime);

    if (endTime <= startTime) {
        throw new ApiError(
            400,
            "End time must be greater than start time"
        );
    }

    return await Session.create({
        teacherId: sessionData.teacherId,
        startTime,
        endTime,
    });
};


export const bookSession = async (
  sessionId: string,
  userId: string
) => {

  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const session = await Session.findById(sessionId);

  if (!session) {
    throw new ApiError(404, "Session not found");
  }

  if (session.status !== SessionStatus.AVAILABLE) {
    throw new ApiError(409, "Session is not available");
  }

  session.status = SessionStatus.BOOKED;
  session.userId = user._id;

  await session.save();

  return session;
};

export const completeSession = async (
    sessionId: string
) => {

    const session = await Session.findById(sessionId);

    if (!session) {
        throw new ApiError(404, "Session not found");
    }

    if (session.status !== SessionStatus.BOOKED) {
        throw new ApiError(
            400,
            "Only booked sessions can be completed"
        );
    }

    session.status = SessionStatus.COMPLETED;
    session.completedAt = new Date();

    await session.save();

    return session;
};

export const getAvailableSessions = async (
  dateTimestamp: string
) => {

  const date = new Date(Number(dateTimestamp));

  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  return await Session.aggregate([
    {
      $match: {
        status: SessionStatus.AVAILABLE,
        startTime: {
          $gte: startOfDay,
          $lte: endOfDay,
        },
      },
    },
    {
      $lookup: {
        from: "teachers",
        localField: "teacherId",
        foreignField: "_id",
        as: "teacher",
      },
    },
    {
      $unwind: "$teacher",
    },
    {
      $project: {
        status: 1,
        startTime: 1,
        endTime: 1,
        "teacher.fullName": 1,
        "teacher.specialization": 1,
        "teacher.experience": 1,
      },
    },
  ]);
};

export const getUserSessions = async (userId: string) => {

    return await Session.aggregate([

        {
            $match: {
                userId: new mongoose.Types.ObjectId(userId),
            },
        },

        {
            $lookup: {
                from: "teachers",
                localField: "teacherId",
                foreignField: "_id",
                as: "teacher",
            },
        },

        {
            $unwind: "$teacher",
        },

        {
            $project: {
                status: 1,
                startTime: 1,
                endTime: 1,
                completedAt: 1,
                teacher: {
                    fullName: "$teacher.fullName",
                    specialization: "$teacher.specialization",
                    experience: "$teacher.experience",
                },
            },
        },

        {
            $group: {
                _id: null,

                upcomingSessions: {
                    $push: {
                        $cond: [
                            {
                                $eq: [
                                    "$status",
                                    SessionStatus.BOOKED,
                                ],
                            },
                            "$$ROOT",
                            "$$REMOVE",
                        ],
                    },
                },

                completedSessions: {
                    $push: {
                        $cond: [
                            {
                                $eq: [
                                    "$status",
                                    SessionStatus.COMPLETED,
                                ],
                            },
                            "$$ROOT",
                            "$$REMOVE",
                        ],
                    },
                },
            },
        },

        {
            $project: {
                _id: 0,
                upcomingSessions: 1,
                completedSessions: 1,
            },
        },

    ]);

};
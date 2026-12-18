import { TBaseTimestamps } from "./base.type";
import { TUser } from "./user.type";

export type TAllmessage = {
   messageText: string;
   userIdSender: string;
   chatGroupId: string;
   createdAt: string;
};

export type TMessageItem = {
   message: string;
   avatar: string | undefined;
   fullName: string | undefined;
   userId: string;
   createdAt: string;
};

export type TStateChat = {
   chatGroupId: string;
   chatGroupName: string;
   chatGroupMembers: TStateChatMember[];
};
export type TStateChatMember = {
   userId: string;
   fullName: TUser["fullName"];
   avatar: TUser["avatar"];
};

export type TChatGroup = {
   id: string;
   name?: string;
   ownerId: string;
   owner: TUser;
   chatGroupMembers: TChatGroupMember[];
} & TBaseTimestamps;

export type TChatGroupMember = {
   id: string;
   userId: string;
   chatGroupId: string;
   user: TUser;
   createdAt: string;
   updatedAt: string;
} & TBaseTimestamps;

export type TCreateRoomRes = {
   chatGroupId: string;
};

export type TCreateRoomReq = {
   accessToken: string;
   targetUserIds: string[];
   name?: string;
};

export type TSendMessageReq = {
   message: string;
   accessToken: string;
   chatGroupId: string;
};

export type TJoinRoomReq = {
   chatGroupId: string;
   accessToken: string;
};

export type TJoinRoomRes = {
   chatGroupId: string;
};

export type TLeaveRoomReq = {
   chatGroupId: string;
};

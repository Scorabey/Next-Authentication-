export interface IAccount {
    id: string
    email: string
    emailVerified: boolean
    role: "USER" | "ADMIN"
    updatedAt: any
    createdAt: any
}

export interface IProfile {
    id: string
    accountId: string
    avatar: string
    username: string
    description: string
}

export interface IUser extends IAccount, Omit<IProfile, "id"> {}

export interface IUserApi {
    me(): Promise<IUser | null>
}
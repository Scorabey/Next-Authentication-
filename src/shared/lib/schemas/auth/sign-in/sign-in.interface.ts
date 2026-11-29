import { IUser, SignInDto } from "@/shared"


export interface ISignInApi {
    signIn({ email, password }: SignInDto): Promise<IUser>
}
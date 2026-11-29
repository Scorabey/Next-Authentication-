import { IUser } from "@/shared";
import { SignUpDto } from "@/shared";

export interface ISignUpApi {
    signUp({ email, password }: Omit<SignUpDto, "confirm">): Promise<IUser>
}
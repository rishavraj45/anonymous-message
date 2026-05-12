import { Message } from "@/model/User";
export interface ApiResponse {
    success : boolean;
    message : string;
    // ? makes it optional
    isAcceptingMessages?: boolean
    messages?: Array<Message>  
}
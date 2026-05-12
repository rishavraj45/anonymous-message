import {z} from "zod"

//zod verification
export const signInSchema = z.object({
    identifier : z.string(),
    password : z.string()
})
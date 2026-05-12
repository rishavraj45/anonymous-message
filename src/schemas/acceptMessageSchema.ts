import {z} from "zod"

//zod verification
export const acceptMessageSchema = z.object({
    acceptMessages : z.boolean()
})
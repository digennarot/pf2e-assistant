import * as z from "zod";
import { zRuleElementSource } from "./base.ts";

export const zTokenImageSource = zRuleElementSource.extend({
    key: z.literal("TokenImage"),
    value: z.string().nullable().optional(),
    tint: z.string().nullable().optional(),
    alpha: z.number().nullable().optional(),
    scale: z.number().nullable().optional(),
    ring: z
        .strictObject({
            subject: z
                .strictObject({
                    texture: z.string().nullable().optional(),
                    scale: z.number().nullable().optional()
                })
                .nullable()
                .optional(),
            colors: z
                .strictObject({
                    background: z.string().nullable().optional(),
                    ring: z.string().nullable().optional()
                })
                .nullable()
                .optional(),
            effects: z.number().nullable().optional(),
            enabled: z.boolean().optional()
        })
        .nullable()
        .optional(),
    animation: z
        .strictObject({
            duration: z.number().optional(),
            transition: z.string().optional(),
            easing: z.literal(["easeInOutCosine", "easeOutCircle", "easeInCircle"]).optional(),
            name: z.string().optional()
        })
        .nullable()
        .optional()
});

export type zTokenImageSource = z.infer<typeof zTokenImageSource>;

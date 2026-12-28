import { Assistant } from "assistant.ts";

export const path = ["Actions", "Gremlin Lice"];

export const actions: Assistant.Action[] = [
    {
        trigger: "saving-throw",
        predicate: ["item:type:action", "item:gremlin-lice", "check:outcome:failure"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.origin) return;
            if (!data.item?.isOfType("action")) return;
            const reroll = Assistant.createReroll();

            reroll.updateCondition.push(
                ...((await game.assistant.socket.addCondition(data.speaker.actor, "stupefied", { value: 1 })) ?? [])
            );

            return reroll;
        }
    },
    {
        trigger: "saving-throw",
        predicate: ["item:type:action", "item:gremlin-lice", "check:outcome:critical-failure"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.origin) return;
            if (!data.item?.isOfType("action")) return;
            const reroll = Assistant.createReroll();

            reroll.updateCondition.push(
                ...((await game.assistant.socket.addCondition(data.speaker.actor, "stupefied", { value: 2 })) ?? [])
            );

            return reroll;
        }
    }
];

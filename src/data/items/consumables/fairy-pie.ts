import { Assistant } from "assistant.ts";
import { PF2E_EQUIPMENT_EFFECTS } from "compendium-packs.ts";

export const path = ["Items", "Consumables", "Fairy Pie"];

export const actions: Assistant.Action[] = [
    {
        trigger: "consumable",
        predicate: ["item:fairy-pie-apple"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-fairy-pie-apple"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-fey-feast-penalty"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
    {
        trigger: "consumable",
        predicate: ["item:fairy-pie-blackbird"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-fairy-pie-blackbird"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-fey-feast-penalty"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
    {
        trigger: "consumable",
        predicate: ["item:fairy-pie-meat"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-fairy-pie-meat"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-fey-feast-penalty"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
];

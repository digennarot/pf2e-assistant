import { Assistant } from "assistant.ts";
import { PF2E_EQUIPMENT_EFFECTS } from "compendium-packs.ts";

export const path = ["Items", "Consumables", "Magic Mushroom"];

export const actions: Assistant.Action[] = [
    {
        trigger: "consumable",
        predicate: ["item:magic-mushroom-bigger"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-magic-mushroom-bigger"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
    {
        trigger: "consumable",
        predicate: ["item:magic-mushroom-cannier"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-magic-mushroom-cannier"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
    {
        trigger: "consumable",
        predicate: ["item:magic-mushroom-smaller"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-magic-mushroom-smaller"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
    {
        trigger: "consumable",
        predicate: ["item:magic-mushroom-spicier"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-magic-mushroom-spicier"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
    {
        trigger: "consumable",
        predicate: ["item:magic-mushroom-sweeter"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-magic-mushroom-sweeter"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
];

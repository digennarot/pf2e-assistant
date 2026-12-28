import { Assistant } from "assistant.ts";
import { PF2E_EQUIPMENT_EFFECTS } from "compendium-packs.ts";

export const path = ["Items", "Consumables", "Energy Ointment"];

export const actions: Assistant.Action[] = [
    {
        trigger: "consumable",
        predicate: ["item:energy-ointment-lesser"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-energy-ointment-lesser"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
    {
        trigger: "consumable",
        predicate: ["item:energy-ointment-moderate"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-energy-ointment-moderate"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
    {
        trigger: "consumable",
        predicate: ["item:energy-ointment-greater"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-energy-ointment-greater"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
];

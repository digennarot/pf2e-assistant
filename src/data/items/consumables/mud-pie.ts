import { Assistant } from "assistant.ts";
import { PF2E_EQUIPMENT_EFFECTS } from "compendium-packs.ts";

export const path = ["Items", "Consumables", "Mud Pie"];

export const actions: Assistant.Action[] = [
    {
        trigger: "consumable",
        predicate: ["item:mud-pie"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(
                target.actor,
                PF2E_EQUIPMENT_EFFECTS["effect-mud-pie"],
                {
                    origin: data.speaker,
                    item: data.item
                }
            );

        }
    },
];

import { Assistant } from "assistant.ts";
import { PF2E_EQUIPMENT_EFFECTS } from "compendium-packs.ts";

export const path = ["Items", "Consumables", "Scholar's Drop"];

export const actions: Assistant.Action[] = [
    {
        trigger: "consumable",
        predicate: ["item:scholars-drop"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("consumable")) return;

            const target = data.targets[0] ?? data.speaker;
            const effect = target.actor.hasCondition("fatigued")
                ? PF2E_EQUIPMENT_EFFECTS["effect-scholars-drop-secondary-effect"]
                : PF2E_EQUIPMENT_EFFECTS["effect-scholars-drop"];

            await game.assistant.socket.addEffect(target.actor, effect, {
                origin: data.speaker,
                item: data.item
            });
        }
    }
];

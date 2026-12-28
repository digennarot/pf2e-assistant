import { Assistant } from "assistant.ts";
import { PF2E_FEAT_EFFECTS } from "compendium-packs.ts";

export const path = ["Feats", "Don't Stop Dancing"];

export const actions: Assistant.Action[] = [
    {
        trigger: "action",
        predicate: ["item:dont-stop-dancing"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("feat")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(target.actor, PF2E_FEAT_EFFECTS["effect-dont-stop-dancing"], {
                origin: data.speaker,
                item: data.item,
                target: target
            });
        }
    }
];

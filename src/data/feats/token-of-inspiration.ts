import { Assistant } from "assistant.ts";
import { PF2E_FEAT_EFFECTS } from "compendium-packs.ts";

export const path = ["Feats", "Token of Inspiration"];

export const actions: Assistant.Action[] = [
    {
        trigger: "action",
        predicate: ["item:token-of-inspiration"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("feat")) return;

            const target = data.targets[0] ?? data.speaker;

            await game.assistant.socket.addEffect(target.actor, PF2E_FEAT_EFFECTS["effect-token-of-inspiration"], {
                origin: data.speaker,
                item: data.item,
                target: target
            });
        }
    }
];

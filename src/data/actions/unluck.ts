import { Assistant } from "assistant.ts";
import { PF2E_FEAT_EFFECTS } from "compendium-packs.ts";
import { Utils } from "utils.ts";

export const path = ["Actions", "Unluck"];

export const actions: Assistant.Action[] = [
    {
        trigger: "saving-throw",
        predicate: [
            "item:type:action",
            "item:unluck",
            { or: ["check:outcome:failure", "check:outcome:critical-failure"] }
        ],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.origin) return;
            if (!data.item?.isOfType("action")) return;
            if (!Utils.Roll.isRolledCheckRoll(data.roll)) return;
            const reroll = Assistant.createReroll();

            reroll.removeItem.push(
                ...(await game.assistant.socket.addEffect(data.speaker.actor, PF2E_FEAT_EFFECTS["effect-unluck"], {
                    origin: data.origin,
                    item: data.item,
                    target: data.speaker,
                    roll: data.roll
                }))
            );

            return reroll;
        }
    }
];

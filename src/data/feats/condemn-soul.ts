import { Assistant } from "assistant.ts";
import { PF2E_FEAT_EFFECTS } from "compendium-packs.ts";
import { Utils } from "utils.ts";

export const path = ["Feats", "Condemn Soul"];

export const actions: Assistant.Action[] = [
    {
        trigger: "saving-throw",
        predicate: [
            "item:type:feat",
            "item:condemn-soul",
            { or: ["check:outcome:failure", "check:outcome:critical-failure"] }
        ],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.origin) return;
            if (!data.item?.isOfType("feat")) return;
            if (!Utils.Roll.isRolledCheckRoll(data.roll)) return;
            const reroll = Assistant.createReroll();
            const degree = data.roll.degreeOfSuccess === 3 ? "critical-failure" : "failure";

            reroll.removeItem.push(
                ...(await game.assistant.socket.addEffect(
                    data.speaker.actor,
                    PF2E_FEAT_EFFECTS["effect-condemn-soul"],
                    {
                        origin: data.origin,
                        item: data.item,
                        target: data.speaker,
                        roll: data.roll,
                        choiceSet: { selection: degree }
                    }
                ))
            );

            return reroll;
        }
    }
];

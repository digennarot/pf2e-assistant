import { Assistant } from "assistant.ts";
import { PF2E_SPELL_EFFECTS } from "compendium-packs.ts";
import { Utils } from "utils.ts";

export const path = ["Spells", "4th Rank", "Commune with Corazal"];

export const actions: Assistant.Action[] = [
    {
        trigger: "skill-check",
        predicate: ["item:type:spell", "item:commune-with-corazal", "check:outcome:success"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("spell")) return;
            const reroll = Assistant.createReroll();

            reroll.updateCondition.push(
                ...((await game.assistant.socket.addCondition(data.speaker.actor, "drained", { value: 1 })) ?? []),
                ...((await game.assistant.socket.addCondition(data.speaker.actor, "stupefied", { value: 1 })) ?? [])
            );

            return reroll;
        }
    },
    {
        trigger: "skill-check",
        predicate: ["item:type:spell", "item:commune-with-corazal", "check:outcome:critical-failure"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.item?.isOfType("spell")) return;
            if (!Utils.Roll.isRolledCheckRoll(data.roll)) return;
            const reroll = Assistant.createReroll();

            reroll.removeItem.push(
                ...(await game.assistant.socket.addEffect(
                    data.speaker.actor,
                    PF2E_SPELL_EFFECTS["spell-effect-commune-with-corazal-critical-failure"],
                    {
                        origin: data.origin ?? data.speaker,
                        item: data.item,
                        target: data.speaker,
                        roll: data.roll
                    }
                ))
            );

            return reroll;
        }
    }
];

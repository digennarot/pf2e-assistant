import { Assistant } from "assistant.ts";
import { PF2E_SPELL_EFFECTS } from "compendium-packs.ts";
import { Utils } from "utils.ts";

export const path = ["Spells", "1st Rank", "Clouded Focus"];

export const actions: Assistant.Action[] = [
    {
        trigger: "saving-throw",
        predicate: ["item:type:spell", "item:clouded-focus", "check:outcome:success"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.origin) return;
            if (!data.item?.isOfType("spell")) return;
            if (!Utils.Roll.isRolledCheckRoll(data.roll)) return;
            const reroll = Assistant.createReroll();

            reroll.removeItem.push(
                ...(await game.assistant.socket.addEffect(
                    data.speaker.actor,
                    PF2E_SPELL_EFFECTS["spell-effect-clouded-focus"],
                    {
                        origin: data.origin,
                        item: data.item,
                        target: data.speaker,
                        roll: data.roll,
                        duration: {
                            value: 1,
                            unit: "rounds",
                            expiry: "turn-start",
                            sustained: false
                        }
                    }
                ))
            );

            return reroll;
        }
    },
    {
        trigger: "saving-throw",
        predicate: [
            "item:type:spell",
            "item:clouded-focus",
            { or: ["check:outcome:failure", "check:outcome:critical-failure"] }
        ],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (!data.origin) return;
            if (!data.item?.isOfType("spell")) return;
            if (!Utils.Roll.isRolledCheckRoll(data.roll)) return;
            const reroll = Assistant.createReroll();

            reroll.removeItem.push(
                ...(await game.assistant.socket.addEffect(
                    data.speaker.actor,
                    PF2E_SPELL_EFFECTS["spell-effect-clouded-focus"],
                    {
                        origin: data.origin,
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

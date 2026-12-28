import { GrantItemSource } from "@7h3laughingman/pf2e-types";
import { Assistant } from "assistant.ts";
import { PF2E_CONDITIONS } from "compendium-packs.ts";
import { Utils } from "utils.ts";

export const path = ["Actions", "Witticism"];

export const actions: Assistant.Action[] = [
    {
        trigger: "skill-check",
        predicate: ["action:witticism", { or: ["check:outcome:success", "check:outcome:critical-success"] }],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;
            if (data.targets.length !== 1) return;
            if (!Utils.Roll.isRolledCheckRoll(data.roll)) return;
            const reroll = Assistant.createReroll();

            reroll.removeItem.push(
                ...(await game.assistant.socket.createEmbeddedItem(data.targets[0].actor, {
                    name: "Effect: Witticism",
                    type: "effect",
                    system: {
                        description: {
                            value: `<p>The target is @UUID[${PF2E_CONDITIONS["stupefied"]}]{Stupefied 1} until the end of its next turn or until it damages you, whichever comes first.</p>`
                        },
                        rules: [
                            {
                                key: "GrantItem",
                                onDeleteActions: {
                                    grantee: "restrict"
                                },
                                uuid: PF2E_CONDITIONS["stupefied"]
                            } as GrantItemSource
                        ],
                        slug: "effect-witticism",
                        publication: {
                            title: "Pathfinder Player Core",
                            license: "ORC",
                            remaster: true
                        },
                        duration: {
                            value: 1,
                            unit: "rounds",
                            expiry: "turn-end",
                            sustained: false
                        },
                        context: {
                            origin: {
                                actor: data.speaker.actor.uuid,
                                token: data.speaker.token.uuid,
                                rollOptions: data.speaker.actor.getSelfRollOptions("origin")
                            },
                            target: {
                                actor: data.targets[0].actor.uuid,
                                token: data.targets[0].token.uuid
                            },
                            roll: {
                                total: data.roll.total,
                                degreeOfSuccess: data.roll.degreeOfSuccess
                            }
                        }
                    },
                    img: "icons/skills/social/theft-pickpocket-bribery-brown.webp"
                }))
            );

            return reroll;
        }
    }
];

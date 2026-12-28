import { GrantItemSource } from "@7h3laughingman/pf2e-types";
import { Assistant } from "assistant.ts";
import { PF2E_CONDITIONS } from "compendium-packs.ts";
import { Utils } from "utils.ts";

export const path = ["Actions", "Green Thumb"];

export const actions: Assistant.Action[] = [
    {
        trigger: "action",
        predicate: ["action:green-thumb"],
        process: async (data: Assistant.Data) => {
            if (!data.speaker) return;

            await game.assistant.socket.createEmbeddedItem(data.speaker.actor, {
                name: "Effect: Green Thumb",
                type: "effect",
                system: {
                    description: {
                        value: `<p>You are @UUID[${PF2E_CONDITIONS["concealed"]}]{Concealed} until the start of your next turn. As the nature of this effect leaves your location obvious, you can't use this concealment to Hide or Sneak.</p>`
                    },
                    rules: [
                        {
                            key: "GrantItem",
                            onDeleteActions: {
                                grantee: "restrict"
                            },
                            uuid: PF2E_CONDITIONS["concealed"]
                        } as GrantItemSource
                    ],
                    slug: "effect-green-thumb",
                    publication: {
                        title: "Pathfinder Player Core",
                        license: "ORC",
                        remaster: true
                    },
                    duration: {
                        value: 1,
                        unit: "rounds",
                        expiry: "turn-start",
                        sustained: false
                    },
                    context: {
                        origin: {
                            actor: data.speaker.actor.uuid,
                            token: data.speaker.token.uuid,
                            rollOptions: data.speaker.actor.getSelfRollOptions("origin")
                        },
                        target: {
                            actor: data.speaker.actor.uuid,
                            token: data.speaker.token.uuid
                        }
                    }
                },
                img: Utils.System.path("icons/actions/OneAction.webp")
            });
        }
    }
];

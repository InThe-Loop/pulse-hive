export type AvatarHairStyle =
    | "short"
    | "fade"
    | "long"
    | "waves"
    | "curly"
    | "curls"
    | "afro"
    | "braids"
    | "locs"
    | "bun"
    | "headwrap"
    | "cap";

export type AvatarAccessory =
    | "none"
    | "glasses"
    | "hoops"
    | "earrings"
    | "cap";

export type AvatarDefinition = {
    id: string;
    name: string;
    background: string;
    skin: string;
    hair: string;
    shirt: string;
    hairStyle: AvatarHairStyle;
    accessory: AvatarAccessory;
};

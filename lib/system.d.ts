import type { ColorLevel } from "./types";
export declare class System {
    /** Manual override: true/false forces colors; null uses environment detection. */
    static setEnabled(enabled: boolean | null): void;
    static getEnabledOverride(): boolean | null;
    /** Manual color level override; null uses environment detection. */
    static setLevel(level: ColorLevel | null): void;
    static getLevelOverride(): ColorLevel | null;
    static colorSupported(): boolean;
    static colorLevel(): ColorLevel;
    private static maxEnvLevel;
    private static isWin32;
    private static colorTermEnv;
    private static colorAllowed;
    private static forceColorEnabled;
}

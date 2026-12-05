interface RoomState {style:number; image:string; music:string; turn:number}
interface SceneState {rooms:Record<string,RoomState>; buildings:Record<string,number>; street:boolean;garden:boolean}
export interface WorldState {
 id:string;seed:string;revision:number;lastRoom:string;scene:SceneState;past:SceneState[];future:SceneState[];
 receipts:{id:string;signature:string}[];retired:string[];
}
interface Command {worldId:string;id:string;revision:number;type:string;room:string;value?:unknown}
export const rooms:Record<string,{name:string;house:string;track:string;object:string;surface:string;image:string}>;
export const seeds:string[];
export function createWorld(seed:string,legacy?:number):WorldState;
export function edit(world:WorldState,command:Command):WorldState;

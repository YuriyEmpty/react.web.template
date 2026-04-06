/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 06.04.2026
 */

export interface ICounterState {
    count: number
}

export interface ICounterActions {
    increment: () => void
    decrement: () => void
    reset: () => void
}

export type TCounterStore = ICounterState & ICounterActions
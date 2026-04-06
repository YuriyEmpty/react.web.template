/**
 * Created by: YuriyEmpty
 * Email: yuriyempty@gmail.com
 * Date: 06.04.2026
 */

import { create } from "zustand";
import { TCounterStore } from "./counter.interfaces";

export const useCounterStore = create<TCounterStore>(set => ({
    count: 0,
    increment: () => set(state => ({ count: state.count + 1 })),
    decrement: () => set(state => ({ count: state.count - 1 })),
    reset: () => set({ count: 0 })
}))